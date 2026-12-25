/**
 * ============================================================================
 * JIRA -> GOOGLE SHEET (Incident_And_Issue_Log) -> HTML DASHBOARD SYNC TOOL
 * ============================================================================
 * Features:
 *  1. Pulls tasks/incidents from Jira Cloud REST API v3 (/rest/api/3/search/jql)
 *     into the exact 22-column schema (Cols A-V) of tab "Incident_And_Issue_Log"
 *     required by Nick_Scali_Support_SLA_Dashboard.html.
 *  2. Supports both Nick Scali (WWS, OP, WDP) and test Jira projects (e.g. AZP).
 *  3. Includes a Web App JSON endpoint (doGet) so the HTML Dashboard can sync
 *     live data directly from Google Sheets (even inside Google Workspace!).
 *  4. Stores Email & API Token privately in PropertiesService.getUserProperties().
 * ============================================================================
 */

const CONFIG_DEFAULTS = {
  JIRA_BASE_URL: 'https://nickscali.atlassian.net',
  DEFAULT_JQL:
    'project IN (WWS, OP, WDP) AND (issuetype IN (Bug, Incident) OR priority IN (Highest, High, Critical, P1, P2) OR labels = "pir-action") AND updated >= -30d ORDER BY updated DESC',
  LOG_SHEET: 'Incident_And_Issue_Log',
  DASHBOARD_SHEET: 'Daily_Dashboard',
  SYDNEY_TZ: 'Australia/Sydney',
  VN_TZ: 'Asia/Ho_Chi_Minh',
  MAX_RESULTS_PER_PAGE: 100
};

/**
 * Adds custom menu when Google Sheet opens.
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔄 Jira → Dashboard')
    .addItem('⚡ Sync Jira vào Incident_And_Issue_Log ngay', 'syncJiraToIncidentLog')
    .addSeparator()
    .addItem('🔑 Cài đặt kết nối Jira (URL / Email / Token / JQL)', 'configureJiraSettings')
    .addItem('🧪 Kiểm tra kết nối Jira', 'testJiraConnection')
    .addSeparator()
    .addItem('⏰ Bật tự động Sync cuối ngày (18:00 VN)', 'setupDailyAutoSync')
    .addItem('🛑 Tắt tự động Sync', 'removeDailyAutoSync')
    .addToUi();
}

/**
 * Web App Endpoint (Deploy -> New deployment -> Web app)
 * - GET <webAppUrl>              : Returns current rows in Incident_And_Issue_Log as JSON
 * - GET <webAppUrl>?action=sync  : Pulls fresh Jira tasks -> updates Sheet -> returns JSON
 */
function doGet(e) {
  const callback = (e && e.parameter && e.parameter.callback) ? String(e.parameter.callback).trim() : '';
  try {
    const action = (e && e.parameter && e.parameter.action) ? String(e.parameter.action).toLowerCase() : 'read';
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    if (action === 'sync') {
      syncJiraToIncidentLog_(ss);
    }

    const sheet = ss.getSheetByName(CONFIG_DEFAULTS.LOG_SHEET);
    if (!sheet) {
      return jsonResponse_({ ok: false, error: `Không tìm thấy tab "${CONFIG_DEFAULTS.LOG_SHEET}". Hãy chạy Sync Jira trước.` }, callback);
    }

    const lastRow = sheet.getLastRow();
    const lastCol = Math.min(sheet.getLastColumn(), 22);
    const values = lastRow > 1 ? sheet.getRange(2, 1, lastRow - 1, lastCol).getDisplayValues() : [];

    const props = PropertiesService.getUserProperties();
    const baseUrl = props.getProperty('JIRA_BASE_URL') || CONFIG_DEFAULTS.JIRA_BASE_URL;

    return jsonResponse_({
      ok: true,
      action: action,
      syncedAtVn: Utilities.formatDate(new Date(), CONFIG_DEFAULTS.VN_TZ, 'yyyy-MM-dd HH:mm:ss'),
      jiraBaseUrl: `${baseUrl.replace(/\/+$/, '')}/browse/`,
      count: values.length,
      rows: values
    }, callback);
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message }, callback);
  }
}

function jsonResponse_(obj, callback) {
  const json = JSON.stringify(obj);
  if (callback && /^[a-zA-Z0-9_.$]+$/.test(callback)) {
    return ContentService.createTextOutput(`${callback}(${json});`).setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Interactive prompt to store Jira credentials & JQL sec
 
 urely.
 */
function configureJiraSettings() {
  const ui = SpreadsheetApp.getUi();
  const props = PropertiesService.getUserProperties();

  const currentUrl = props.getProperty('JIRA_BASE_URL') || CONFIG_DEFAULTS.JIRA_BASE_URL;
  const currentEmail = props.getProperty('JIRA_EMAIL') || '';
  const currentJql = props.getProperty('JIRA_JQL') || CONFIG_DEFAULTS.DEFAULT_JQL;

  const urlRes = ui.prompt(
    'Bước 1/4 — Jira Base URL',
    `Nhập URL Jira (VD: https://nickscali.atlassian.net hoặc Jira site test của bạn)\nHiện tại: ${currentUrl}`,
    ui.ButtonSet.OK_CANCEL
  );
  if (urlRes.getSelectedButton() !== ui.Button.OK) return;
  const baseUrl = (urlRes.getResponseText().trim() || currentUrl).replace(/\/+$/, '');

  const emailRes = ui.prompt(
    'Bước 2/4 — Atlassian Email',
    `Nhập email đăng nhập Jira (hiện tại: ${currentEmail || 'chưa có'}):`,
    ui.ButtonSet.OK_CANCEL
  );
  if (emailRes.getSelectedButton() !== ui.Button.OK) return;
  const email = emailRes.getResponseText().trim() || currentEmail;

  const tokenRes = ui.prompt(
    'Bước 3/4 — Atlassian API Token',
    'Dán API Token tạo tại id.atlassian.com/manage-profile/security/api-tokens\n(Để trống nếu giữ token cũ):',
    ui.ButtonSet.OK_CANCEL
  );
  if (tokenRes.getSelectedButton() !== ui.Button.OK) return;
  const newToken = tokenRes.getResponseText().trim();

  const jqlRes = ui.prompt(
    'Bước 4/4 — JQL Filter',
    `Nhập JQL để lọc tasks (VD test sprint hiện tại: project = AZP AND sprint in openSprints() ORDER BY updated DESC)\nHiện tại: ${currentJql}`,
    ui.ButtonSet.OK_CANCEL
  );
  if (jqlRes.getSelectedButton() !== ui.Button.OK) return;
  const jql = jqlRes.getResponseText().trim() || currentJql;

  props.setProperty('JIRA_BASE_URL', baseUrl);
  props.setProperty('JIRA_EMAIL', email);
  if (newToken) props.setProperty('JIRA_API_TOKEN', newToken);
  props.setProperty('JIRA_JQL', jql);

  ui.alert('✅ Đã lưu cấu hình Jira an toàn! Bây giờ bạn có thể bấm "⚡ Sync Jira vào Incident_And_Issue_Log ngay".');
}

function getJiraConfig_() {
  const props = PropertiesService.getUserProperties();
  const baseUrl = props.getProperty('JIRA_BASE_URL') || CONFIG_DEFAULTS.JIRA_BASE_URL;
  const email = props.getProperty('JIRA_EMAIL');
  const token = props.getProperty('JIRA_API_TOKEN');
  const jql = props.getProperty('JIRA_JQL') || CONFIG_DEFAULTS.DEFAULT_JQL;

  if (!email || !token) {
    throw new Error('Chưa cấu hình Jira Email / API Token. Vào menu "🔄 Jira → Dashboard → 🔑 Cài đặt kết nối Jira" trước.');
  }
  return { baseUrl, email, token, jql };
}

function testJiraConnection() {
  const ui = SpreadsheetApp.getUi();
  try {
    const cfg = getJiraConfig_();
    const authHeader = 'Basic ' + Utilities.base64Encode(`${cfg.email}:${cfg.token}`);
    const resp = UrlFetchApp.fetch(`${cfg.baseUrl}/rest/api/3/myself`, {
      method: 'get',
      headers: { Authorization: authHeader, Accept: 'application/json' },
      muteHttpExceptions: true
    });
    if (resp.getResponseCode() !== 200) {
      throw new Error(`HTTP ${resp.getResponseCode()}: ${resp.getContentText().slice(0, 300)}`);
    }
    const me = JSON.parse(resp.getContentText());
    ui.alert(`✅ Kết nối thành công!\n\nSite: ${cfg.baseUrl}\nUser: ${me.displayName} (${me.emailAddress})`);
  } catch (err) {
    ui.alert(`❌ Kết nối thất bại:\n${err.message}`);
  }
}

/**
 * MAIN BUTTON / MENU ENTRYPOINT: Assign "syncJiraToIncidentLog" to your Sheet button.
 */
function syncJiraToIncidentLog() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let isInteractive = false;
  try { SpreadsheetApp.getUi(); isInteractive = true; } catch (_) {}

  try {
    if (isInteractive) ss.toast('Đang kéo danh sách tasks từ Jira...', '🔄 Jira Sync', 10);
    const count = syncJiraToIncidentLog_(ss);
    const nowVn = Utilities.formatDate(new Date(), CONFIG_DEFAULTS.VN_TZ, 'dd/MM/yyyy HH:mm:ss');
    if (isInteractive) {
      ss.toast(`Đã cập nhật ${count} tasks vào tab "${CONFIG_DEFAULTS.LOG_SHEET}" lúc ${nowVn}.`, '✅ Hoàn tất', 6);
    }
  } catch (err) {
    Logger.log('Sync Error: ' + err.stack);
    if (isInteractive) SpreadsheetApp.getUi().alert(`❌ Lỗi đồng bộ Jira:\n${err.message}`);
    else throw err;
  }
}

function syncJiraToIncidentLog_(ss) {
  const cfg = getJiraConfig_();
  const issues = fetchAllJiraIssues_(cfg);
  writeIncidentLogSheet_(ss, issues, cfg.baseUrl);
  writeDashboardSheet_(ss, issues, cfg);
  return issues.length;
}

function fetchAllJiraIssues_(cfg) {
  const authHeader = 'Basic ' + Utilities.base64Encode(`${cfg.email}:${cfg.token}`);
  const endpoint = `${cfg.baseUrl}/rest/api/3/search/jql`;
  const fields = [
    'summary', 'project', 'issuetype', 'priority', 'status',
    'assignee', 'reporter', 'created', 'updated', 'resolutiondate',
    'labels', 'components', 'fixVersions', 'parent'
  ];

  const allIssues = [];
  let nextPageToken = null;
  let pageCount = 0;

  do {
    const payload = { jql: cfg.jql, maxResults: CONFIG_DEFAULTS.MAX_RESULTS_PER_PAGE, fields: fields };
    if (nextPageToken) payload.nextPageToken = nextPageToken;

    const resp = UrlFetchApp.fetch(endpoint, {
      method: 'post',
      contentType: 'application/json',
      headers: { Authorization: authHeader, Accept: 'application/json' },
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    });

    if (resp.getResponseCode() !== 200) {
      throw new Error(`Jira API lỗi HTTP ${resp.getResponseCode()}: ${resp.getContentText().slice(0, 400)}`);
    }

    const data = JSON.parse(resp.getContentText());
    if (Array.isArray(data.issues)) allIssues.push(...data.issues);
    nextPageToken = data.nextPageToken || null;
    pageCount++;
  } while (nextPageToken && pageCount < 20);

  return allIssues;
}

/**
 * Helper mappers to match Nick_Scali_Support_SLA_Dashboard.html exact schema (Cols A-V).
 */
function mapSeverityCode_(priorityName) {
  const p = String(priorityName || '').toLowerCase().trim();
  if (/\bp1\b/.test(p)) return 'P1';
  if (/\bp2\b/.test(p)) return 'P2';
  if (/\bp3\b/.test(p)) return 'P3';
  if (/\bp4\b/.test(p)) return 'P4';
  if (p.includes('critical') || p.includes('highest') || p.includes('high') || p.includes('blocker')) return 'P1';
  if (p.includes('medium')) return 'P2';
  if (p.includes('lowest')) return 'P4';
  if (p.includes('low')) return 'P3';
  return 'P4';
}

function mapDashboardStatus_(statusObj) {
  const name = ((statusObj && statusObj.name) || '').toLowerCase();
  const cat = ((statusObj && statusObj.statusCategory && statusObj.statusCategory.name) || '').toLowerCase();
  if (cat === 'done' || name === 'done' || name === 'resolved' || name === 'closed') return 'Resolved';
  if (cat === 'in progress' || name.includes('progress') || name.includes('test') || name.includes('review')) return 'In Progress';
  return 'Unresolved';
}

function mapCoverageWindow_(isoStr) {
  if (!isoStr) return 'W2 (12:30-18:00 AEDT)';
  const d = new Date(isoStr);
  if (isNaN(d.getTime())) return 'W2 (12:30-18:00 AEDT)';
  const hhmm = Utilities.formatDate(d, CONFIG_DEFAULTS.SYDNEY_TZ, 'HHmm');
  const val = parseInt(hhmm, 10);
  if (val >= 730 && val < 1230) return 'W1 (07:30-12:30 AEDT)';
  if (val >= 1230 && val < 1800) return 'W2 (12:30-18:00 AEDT)';
  if (val >= 1800 && val < 2200) return 'W3 (18:00-22:00 AEDT)';
  if (val >= 2200 || val < 400) return 'W4 (22:00-04:00 AEDT)';
  return 'W5 (04:00-07:30 AEDT)';
}

function mapCadence_(sev) {
  const map = { P1: '30m (P1)', P2: '2h (P2)', P3: 'Daily (P3)', P4: 'Weekly (P4)' };
  return map[sev] || 'Daily (P3)';
}

function inferSystem_(f) {
  if (f.parent && f.parent.fields && f.parent.fields.summary) return f.parent.fields.summary;
  if (Array.isArray(f.components) && f.components.length > 0) return f.components.map(c => c.name).join(', ');
  if (Array.isArray(f.fixVersions) && f.fixVersions.length > 0) return f.fixVersions.map(v => v.name).join(', ');
  return (f.project && f.project.name) ? f.project.name : 'General';
}

/**
 * Writes the exact 22-column Incident_And_Issue_Log sheet (Cols A-V)
 * consumed directly by Nick_Scali_Support_SLA_Dashboard.html!
 */
function writeIncidentLogSheet_(ss, issues, baseUrl) {
  let sheet = ss.getSheetByName(CONFIG_DEFAULTS.LOG_SHEET);
  if (!sheet) sheet = ss.insertSheet(CONFIG_DEFAULTS.LOG_SHEET);
  sheet.clear();

  const headers = [
    'Detected_Date',       // A (0)
    'Issue_Key',           // B (1)
    'Issue_URL',           // C (2)
    'Issue_Link',          // D (3)
    'Source',              // E (4)
    'System_Market',       // F (5)
    'Severity',            // G (6)
    'Tier',                // H (7)
    'Status',              // I (8)
    'Coverage_Window',     // J (9)
    'Report_Cadence',      // K (10)
    'Ack_Min',             // L (11)
    'Resp_Min',            // M (12)
    'Rest_Min',            // N (13)
    '3rd_Party_Pause_Min', // O (14)
    'Ack_Met',             // P (15)
    'Resp_Met',            // Q (16)
    'Rest_Met',            // R (17)
    'Update_Met',          // S (18)
    'PIR_Status',          // T (19)
    'Assignee',            // U (20)
    'Summary'              // V (21)
  ];

  const rows = issues.map((issue) => {
    const f = issue.fields || {};
    const key = issue.key;
    const url = `${baseUrl}/browse/${key}`;
    const linkFormula = `=HYPERLINK("${url}","${key}")`;
    const dateStr = f.created
      ? Utilities.formatDate(new Date(f.created), CONFIG_DEFAULTS.SYDNEY_TZ, 'yyyy-MM-dd')
      : Utilities.formatDate(new Date(), CONFIG_DEFAULTS.SYDNEY_TZ, 'yyyy-MM-dd');
    const projKey = f.project ? f.project.key : 'JIRA';
    const typeName = f.issuetype ? f.issuetype.name : 'Task';
    const rawStatus = f.status ? f.status.name : '';
    const source = `Jira ${projKey} (${typeName})`;
    const system = inferSystem_(f);
    const severity = mapSeverityCode_(f.priority ? f.priority.name : '');
    const tier = severity === 'P1' || severity === 'P2' ? 'L2' : 'L1';
    const status = mapDashboardStatus_(f.status);
    const windowStr = mapCoverageWindow_(f.created);
    const cadence = mapCadence_(severity);

    let restMin = '';
    if (f.created && f.resolutiondate) {
      restMin = Math.max(1, Math.round((new Date(f.resolutiondate).getTime() - new Date(f.created).getTime()) / 60000));
    }

    const restMet = status === 'Resolved' ? 'Yes' : 'N/A';
    const pirStatus = (severity === 'P1' || severity === 'P2') ? 'Pending Draft' : 'Not Required';
    const assignee = f.assignee ? f.assignee.displayName : 'Unassigned';
    const summary = `[${rawStatus}] ${f.summary || ''}`.trim();

    return [
      dateStr, key, url, linkFormula, source, system, severity, tier, status,
      windowStr, cadence, '', '', restMin, 0,
      'Yes', 'Yes', restMet, 'Yes', pirStatus, assignee, summary
    ];
  });

  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet.getRange(1, 1, 1, headers.length)
    .setBackground('#0F172A').setFontColor('#FFFFFF').setFontWeight('bold').setHorizontalAlignment('center');
  sheet.setFrozenRows(1);

  if (rows.length > 0) {
    sheet.getRange(2, 1, rows.length, headers.length).setValues(rows);
    sheet.getRange(2, 1, rows.length, headers.length).setVerticalAlignment('top').setWrap(true);
  }

  if (sheet.getFilter()) sheet.getFilter().remove();
  sheet.getRange(1, 1, Math.max(rows.length + 1, 2), headers.length).createFilter();
}

/**
 * Generates an executive EOD Daily_Dashboard tab inside Google Sheets.
 */
function writeDashboardSheet_(ss, issues, cfg) {
  let sheet = ss.getSheetByName(CONFIG_DEFAULTS.DASHBOARD_SHEET);
  if (!sheet) sheet = ss.insertSheet(CONFIG_DEFAULTS.DASHBOARD_SHEET, 0);
  sheet.clear();

  const now = new Date();
  const nowSyd = Utilities.formatDate(now, CONFIG_DEFAULTS.SYDNEY_TZ, 'yyyy-MM-dd HH:mm');
  const nowVn = Utilities.formatDate(now, CONFIG_DEFAULTS.VN_TZ, 'yyyy-MM-dd HH:mm');

  let unresolved = 0, inProgress = 0, resolved = 0, openP1 = 0, openP2 = 0;
  issues.forEach((issue) => {
    const f = issue.fields || {};
    const st = mapDashboardStatus_(f.status);
    const sev = mapSeverityCode_(f.priority ? f.priority.name : '');
    if (st === 'Resolved') resolved++;
    else if (st === 'In Progress') inProgress++;
    else unresolved++;
    if (st !== 'Resolved') {
      if (sev === 'P1') openP1++;
      if (sev === 'P2') openP2++;
    }
  });

  sheet.getRange('A1:C1').merge().setValue('JIRA → GOOGLE SHEET → HTML DASHBOARD SYNC SUMMARY');
  sheet.getRange('A1:C1').setBackground('#C0392B').setFontColor('#FFFFFF').setFontSize(13).setFontWeight('bold');
  sheet.setRowHeight(1, 32);

  sheet.getRange('A2:C2').merge().setValue(`Last Synced: ${nowVn} (VN) | ${nowSyd} (Sydney) | Source: ${cfg.baseUrl}`);
  sheet.getRange('A2:C2').setBackground('#F2F3F4').setFontStyle('italic');

  const kpi = [
    ['Metric', 'Count', 'Notes'],
    ['Total Synced Tasks', issues.length, `Saved to tab "${CONFIG_DEFAULTS.LOG_SHEET}"`],
    ['Unresolved (New / To Do)', unresolved, 'Shown in HTML Dashboard'],
    ['In Progress (In Progress / Testing)', inProgress, 'Shown in HTML Dashboard'],
    ['Resolved (Done)', resolved, 'Shown in HTML Dashboard'],
    ['Open P1 Critical', openP1, 'SLA: 5m Ack | 15m Resp | 2h Restore'],
    ['Open P2 High', openP2, 'SLA: 30m Resp | 4h Restore']
  ];
  sheet.getRange(4, 1, kpi.length, 3).setValues(kpi);
  sheet.getRange(4, 1, 1, 3).setBackground('#2C3E50').setFontColor('#FFFFFF').setFontWeight('bold');
  sheet.setColumnWidth(1, 260);
  sheet.setColumnWidth(2, 100);
  sheet.setColumnWidth(3, 340);
}

function setupDailyAutoSync() {
  removeDailyAutoSync(true);
  ScriptApp.newTrigger('syncJiraToIncidentLog').timeBased().everyDays(1).atHour(18).create();
  SpreadsheetApp.getUi().alert('✅ Đã bật tự động đồng bộ mỗi ngày lúc 18:00 (giờ VN)!');
}

function removeDailyAutoSync(silent) {
  ScriptApp.getProjectTriggers().forEach((t) => {
    if (t.getHandlerFunction() === 'syncJiraToIncidentLog') ScriptApp.deleteTrigger(t);
  });
  if (!silent) SpreadsheetApp.getUi().alert('🛑 Đã tắt lịch tự động đồng bộ.');
}
