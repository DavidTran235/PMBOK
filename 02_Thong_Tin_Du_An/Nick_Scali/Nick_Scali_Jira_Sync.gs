/**
 * ============================================================================
 * NICK SCALI — PRODUCTION SUPPORT JIRA SYNC TOOL (Google Sheets Apps Script)
 * ============================================================================
 * Purpose : 1-click end-of-day sync from Nick Scali Jira Cloud (WWS, OP, WDP)
 *           into Google Sheets with an auto-generated Daily SLA Dashboard.
 * Security: Credentials (Email + Atlassian API Token) are stored privately in
 *           PropertiesService.getUserProperties() — NEVER hardcoded in code
 *           (compliant with Annex 7 Section 5.2).
 * Author  : Tan Tran (PM) — Kyanon Digital
 * Version : 1.0 (Dec 2026)
 * ============================================================================
 */

const CONFIG_DEFAULTS = {
  JIRA_BASE_URL: 'https://nickscali.atlassian.net',
  // Default JQL aligned with Annex 7 Section 6 (WWS, OP, WDP production incidents/bugs/P1-P2/PIR)
  DEFAULT_JQL:
    'project IN (WWS, OP, WDP) AND (issuetype IN (Bug, Incident) OR priority IN (Highest, High, Critical, P1, P2) OR labels = "pir-action") AND updated >= -30d ORDER BY updated DESC',
  TICKETS_SHEET: 'Jira_Tickets',
  DASHBOARD_SHEET: 'Daily_Dashboard',
  SYDNEY_TZ: 'Australia/Sydney',
  VN_TZ: 'Asia/Ho_Chi_Minh',
  MAX_RESULTS_PER_PAGE: 100
};

/**
 * Adds a custom menu to Google Sheets when the spreadsheet opens.
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔄 Nick Scali Jira')
    .addItem('⚡ Cập nhật từ Jira ngay (Sync Now)', 'syncNickScaliJira')
    .addSeparator()
    .addItem('🔑 Cài đặt kết nối Jira (Email / API Token / JQL)', 'configureJiraSettings')
    .addItem('🧪 Kiểm tra kết nối (Test Connection)', 'testJiraConnection')
    .addSeparator()
    .addItem('⏰ Bật tự động cập nhật cuối ngày (18:00 VN)', 'setupDailyAutoSync')
    .addItem('🛑 Tắt tự động cập nhật', 'removeDailyAutoSync')
    .addToUi();
}

/**
 * Interactive prompt to store Jira credentials & JQL securely in UserProperties.
 */
function configureJiraSettings() {
  const ui = SpreadsheetApp.getUi();
  const props = PropertiesService.getUserProperties();

  const currentUrl = props.getProperty('JIRA_BASE_URL') || CONFIG_DEFAULTS.JIRA_BASE_URL;
  const currentEmail = props.getProperty('JIRA_EMAIL') || '';
  const currentJql = props.getProperty('JIRA_JQL') || CONFIG_DEFAULTS.DEFAULT_JQL;

  const urlRes = ui.prompt(
    'Bước 1/4 — Jira Base URL',
    `Nhập URL Jira (hiện tại: ${currentUrl}):`,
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
    'Dán API Token tạo tại id.atlassian.com/manage-profile/security/api-tokens\n(Để trống nếu muốn giữ token cũ):',
    ui.ButtonSet.OK_CANCEL
  );
  if (tokenRes.getSelectedButton() !== ui.Button.OK) return;
  const newToken = tokenRes.getResponseText().trim();

  const jqlRes = ui.prompt(
    'Bước 4/4 — JQL Filter (Tùy chọn)',
    `Nhập JQL hoặc bấm OK để giữ mặc định:\n${currentJql}`,
    ui.ButtonSet.OK_CANCEL
  );
  if (jqlRes.getSelectedButton() !== ui.Button.OK) return;
  const jql = jqlRes.getResponseText().trim() || currentJql;

  props.setProperty('JIRA_BASE_URL', baseUrl);
  props.setProperty('JIRA_EMAIL', email);
  if (newToken) props.setProperty('JIRA_API_TOKEN', newToken);
  props.setProperty('JIRA_JQL', jql);

  ui.alert('✅ Đã lưu cấu hình Jira an toàn (riêng tư theo tài khoản của bạn). Bạn có thể bấm "Sync Now" ngay!');
}

/**
 * Helper: Retrieves stored Jira config or throws a clear error.
 */
function getJiraConfig_() {
  const props = PropertiesService.getUserProperties();
  const baseUrl = props.getProperty('JIRA_BASE_URL') || CONFIG_DEFAULTS.JIRA_BASE_URL;
  const email = props.getProperty('JIRA_EMAIL');
  const token = props.getProperty('JIRA_API_TOKEN');
  const jql = props.getProperty('JIRA_JQL') || CONFIG_DEFAULTS.DEFAULT_JQL;

  if (!email || !token) {
    throw new Error(
      'Chưa cấu hình Jira Email / API Token. Vui lòng vào menu "🔄 Nick Scali Jira → 🔑 Cài đặt kết nối Jira" trước.'
    );
  }
  return { baseUrl, email, token, jql };
}

/**
 * Tests the Jira Cloud connection and displays the authenticated user.
 */
function testJiraConnection() {
  const ui = SpreadsheetApp.getUi();
  try {
    const cfg = getJiraConfig_();
    const authHeader = 'Basic ' + Utilities.base64Encode(`${cfg.email}:${cfg.token}`);
    const resp = UrlFetchApp.fetch(`${cfg.baseUrl}/rest/api/3/myself`, {
      method: 'get',
      headers: {
        Authorization: authHeader,
        Accept: 'application/json'
      },
      muteHttpExceptions: true
    });

    const code = resp.getResponseCode();
    if (code !== 200) {
      throw new Error(`HTTP ${code}: ${resp.getContentText().slice(0, 300)}`);
    }
    const me = JSON.parse(resp.getContentText());
    ui.alert(`✅ Kết nối thành công!\n\nSite: ${cfg.baseUrl}\nUser: ${me.displayName} (${me.emailAddress})`);
  } catch (err) {
    ui.alert(`❌ Kết nối thất bại:\n${err.message}`);
  }
}

/**
 * MAIN FUNCTION: Assign this function name ("syncNickScaliJira") to your Sheet Button!
 * Fetches all matching Jira issues via REST API v3 (/rest/api/3/search/jql),
 * updates Jira_Tickets, and refreshes Daily_Dashboard.
 */
function syncNickScaliJira() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let isInteractive = false;
  try {
    SpreadsheetApp.getUi();
    isInteractive = true;
  } catch (_) {
    isInteractive = false; // Running from time-driven trigger
  }

  try {
    const cfg = getJiraConfig_();
    if (isInteractive) ss.toast('Đang tải dữ liệu mới nhất từ Nick Scali Jira...', '🔄 Jira Sync', 10);

    const issues = fetchAllJiraIssues_(cfg);
    writeTicketsSheet_(ss, issues, cfg.baseUrl);
    writeDashboardSheet_(ss, issues, cfg);

    const nowVn = Utilities.formatDate(new Date(), CONFIG_DEFAULTS.VN_TZ, 'dd/MM/yyyy HH:mm:ss');
    if (isInteractive) {
      ss.toast(`Đã đồng bộ ${issues.length} tickets lúc ${nowVn} (VN).`, '✅ Hoàn tất', 6);
    }
  } catch (err) {
    Logger.log('Jira Sync Error: ' + err.stack);
    if (isInteractive) {
      SpreadsheetApp.getUi().alert(`❌ Lỗi khi đồng bộ Jira:\n${err.message}`);
    } else {
      throw err;
    }
  }
}

/**
 * Calls Jira Cloud REST API v3 enhanced search endpoint with pagination.
 */
function fetchAllJiraIssues_(cfg) {
  const authHeader = 'Basic ' + Utilities.base64Encode(`${cfg.email}:${cfg.token}`);
  const endpoint = `${cfg.baseUrl}/rest/api/3/search/jql`;
  const fields = [
    'summary',
    'project',
    'issuetype',
    'priority',
    'status',
    'assignee',
    'reporter',
    'created',
    'updated',
    'resolutiondate',
    'labels'
  ];

  const allIssues = [];
  let nextPageToken = null;
  let pageCount = 0;

  do {
    const payload = {
      jql: cfg.jql,
      maxResults: CONFIG_DEFAULTS.MAX_RESULTS_PER_PAGE,
      fields: fields
    };
    if (nextPageToken) payload.nextPageToken = nextPageToken;

    const resp = UrlFetchApp.fetch(endpoint, {
      method: 'post',
      contentType: 'application/json',
      headers: {
        Authorization: authHeader,
        Accept: 'application/json'
      },
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    });

    const code = resp.getResponseCode();
    if (code !== 200) {
      throw new Error(`Jira API lỗi HTTP ${code}: ${resp.getContentText().slice(0, 400)}`);
    }

    const data = JSON.parse(resp.getContentText());
    if (Array.isArray(data.issues)) {
      allIssues.push(...data.issues);
    }
    nextPageToken = data.nextPageToken || null;
    pageCount++;
  } while (nextPageToken && pageCount < 20); // Safety cap: 2,000 issues

  return allIssues;
}

/**
 * Maps Jira Priority name to Annex 7 SLA Tier (P1–P4).
 */
function mapSlaTier_(priorityName) {
  const p = (priorityName || '').toLowerCase();
  if (p.includes('p1') || p.includes('critical') || p.includes('highest') || p.includes('blocker')) return 'P1 Critical';
  if (p.includes('p2') || p.includes('high')) return 'P2 High';
  if (p.includes('p3') || p.includes('medium')) return 'P3 Medium';
  return 'P4 Low';
}

/**
 * Formats ISO timestamp into readable Sydney time (Annex 7 SLA baseline).
 */
function formatSydneyDate_(isoStr) {
  if (!isoStr) return '';
  const d = new Date(isoStr);
  if (isNaN(d.getTime())) return isoStr;
  return Utilities.formatDate(d, CONFIG_DEFAULTS.SYDNEY_TZ, 'yyyy-MM-dd HH:mm');
}

/**
 * Writes all synced Jira issues into the Jira_Tickets sheet.
 */
function writeTicketsSheet_(ss, issues, baseUrl) {
  let sheet = ss.getSheetByName(CONFIG_DEFAULTS.TICKETS_SHEET);
  if (!sheet) sheet = ss.insertSheet(CONFIG_DEFAULTS.TICKETS_SHEET);
  sheet.clear();

  const headers = [
    'Issue Key',
    'Project',
    'Type',
    'Summary',
    'Jira Priority',
    'Annex 7 SLA Tier',
    'Status',
    'Status Category',
    'Assignee',
    'Reporter',
    'Created (Sydney)',
    'Updated (Sydney)',
    'Resolved (Sydney)',
    'Labels',
    'PIR Required?',
    'Age (Hours)'
  ];

  const nowMs = Date.now();
  const rows = issues.map((issue) => {
    const f = issue.fields || {};
    const key = issue.key;
    const linkFormula = `=HYPERLINK("${baseUrl}/browse/${key}","${key}")`;
    const projectKey = f.project ? f.project.key : '';
    const issueType = f.issuetype ? f.issuetype.name : '';
    const summary = f.summary || '';
    const priority = f.priority ? f.priority.name : 'None';
    const slaTier = mapSlaTier_(priority);
    const status = f.status ? f.status.name : '';
    const statusCat = f.status && f.status.statusCategory ? f.status.statusCategory.name : '';
    const assignee = f.assignee ? f.assignee.displayName : 'Unassigned';
    const reporter = f.reporter ? f.reporter.displayName : '';
    const createdStr = formatSydneyDate_(f.created);
    const updatedStr = formatSydneyDate_(f.updated);
    const resolvedStr = formatSydneyDate_(f.resolutiondate);
    const labels = Array.isArray(f.labels) ? f.labels.join(', ') : '';
    const pirReq =
      slaTier === 'P1 Critical' || slaTier === 'P2 High' || labels.includes('pir-action')
        ? 'YES (3 BDs)'
        : 'No';

    let ageHours = '';
    if (f.created) {
      const endMs = f.resolutiondate ? new Date(f.resolutiondate).getTime() : nowMs;
      ageHours = Math.round(((endMs - new Date(f.created).getTime()) / 3600000) * 10) / 10;
    }

    return [
      linkFormula,
      projectKey,
      issueType,
      summary,
      priority,
      slaTier,
      status,
      statusCat,
      assignee,
      reporter,
      createdStr,
      updatedStr,
      resolvedStr,
      labels,
      pirReq,
      ageHours
    ];
  });

  // Header styling
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet
    .getRange(1, 1, 1, headers.length)
    .setBackground('#2C3E50')
    .setFontColor('#FFFFFF')
    .setFontWeight('bold')
    .setHorizontalAlignment('center');
  sheet.setFrozenRows(1);

  if (rows.length > 0) {
    sheet.getRange(2, 1, rows.length, headers.length).setValues(rows);
    sheet.getRange(2, 1, rows.length, headers.length).setVerticalAlignment('top').setWrap(true);

    // Highlight P1 / P2 rows in SLA Tier column (Col 6)
    const slaBgs = rows.map((r) => {
      if (r[5] === 'P1 Critical') return ['#FADBD8'];
      if (r[5] === 'P2 High') return ['#FCF3CF'];
      if (r[5] === 'P3 Medium') return ['#D6EAF8'];
      return ['#F2F3F4'];
    });
    sheet.getRange(2, 6, rows.length, 1).setBackgrounds(slaBgs).setFontWeight('bold');
  }

  // Column widths
  const widths = [120, 80, 95, 360, 100, 115, 130, 110, 150, 140, 135, 135, 135, 160, 105, 85];
  widths.forEach((w, i) => sheet.setColumnWidth(i + 1, w));

  // Add filter
  if (sheet.getFilter()) sheet.getFilter().remove();
  sheet.getRange(1, 1, Math.max(rows.length + 1, 2), headers.length).createFilter();
}

/**
 * Generates an executive EOD Daily_Dashboard sheet for quick PM / DM review.
 */
function writeDashboardSheet_(ss, issues, cfg) {
  let sheet = ss.getSheetByName(CONFIG_DEFAULTS.DASHBOARD_SHEET);
  if (!sheet) sheet = ss.insertSheet(CONFIG_DEFAULTS.DASHBOARD_SHEET, 0);
  sheet.clear();

  const now = new Date();
  const nowSyd = Utilities.formatDate(now, CONFIG_DEFAULTS.SYDNEY_TZ, 'yyyy-MM-dd HH:mm');
  const nowVn = Utilities.formatDate(now, CONFIG_DEFAULTS.VN_TZ, 'yyyy-MM-dd HH:mm');
  const todaySyd = Utilities.formatDate(now, CONFIG_DEFAULTS.SYDNEY_TZ, 'yyyy-MM-dd');

  let openTotal = 0;
  let openP1 = 0;
  let openP2 = 0;
  let createdToday = 0;
  let resolvedToday = 0;
  let pirOpen = 0;

  const byProject = {};
  const byStatus = {};

  issues.forEach((issue) => {
    const f = issue.fields || {};
    const statusCat = f.status && f.status.statusCategory ? f.status.statusCategory.name : '';
    const isDone = statusCat === 'Done';
    const sla = mapSlaTier_(f.priority ? f.priority.name : '');
    const proj = f.project ? f.project.key : 'OTHER';
    const stName = f.status ? f.status.name : 'Unknown';
    const labels = Array.isArray(f.labels) ? f.labels : [];

    byProject[proj] = (byProject[proj] || 0) + 1;
    byStatus[stName] = (byStatus[stName] || 0) + 1;

    if (!isDone) {
      openTotal++;
      if (sla === 'P1 Critical') openP1++;
      if (sla === 'P2 High') openP2++;
      if (labels.includes('pir-action')) pirOpen++;
    }
    if (f.created && formatSydneyDate_(f.created).startsWith(todaySyd)) createdToday++;
    if (f.resolutiondate && formatSydneyDate_(f.resolutiondate).startsWith(todaySyd)) resolvedToday++;
  });

  // Title banner
  sheet.getRange('A1:E1').merge().setValue('NICK SCALI — DAILY JIRA SUPPORT DASHBOARD (ANNEX 7)');
  sheet.getRange('A1:E1').setBackground('#C0392B').setFontColor('#FFFFFF').setFontSize(14).setFontWeight('bold');
  sheet.setRowHeight(1, 34);

  sheet
    .getRange('A2:E2')
    .merge()
    .setValue(`Last Synced: ${nowVn} (VN)  |  ${nowSyd} (Sydney)  |  Source: ${cfg.baseUrl}`);
  sheet.getRange('A2:E2').setBackground('#F2F3F4').setFontStyle('italic').setFontColor('#444444');

  // KPI Summary table
  const kpiRows = [
    ['KPI Metric', 'Count', 'Notes / Annex 7 Threshold'],
    ['Total Synced Tickets (Last 30d)', issues.length, 'Projects: WWS, OP, WDP'],
    ['Currently Open Tickets', openTotal, 'Status Category != Done'],
    ['Open P1 Critical', openP1, 'SLA: 5m Ack | 15m Resp | 2h Restore | 30m Update'],
    ['Open P2 High', openP2, 'SLA: 30m Resp | 4h Restore | 2h Update (Staffed)'],
    ['Created Today (Sydney)', createdToday, `Date: ${todaySyd}`],
    ['Resolved Today (Sydney)', resolvedToday, `Date: ${todaySyd}`],
    ['Open PIR Actions (pir-action)', pirOpen, 'PIR draft due <= 3 business days']
  ];

  sheet.getRange(4, 1, kpiRows.length, 3).setValues(kpiRows);
  sheet.getRange(4, 1, 1, 3).setBackground('#2C3E50').setFontColor('#FFFFFF').setFontWeight('bold');
  sheet.getRange(5, 2, kpiRows.length - 1, 1).setFontWeight('bold').setHorizontalAlignment('center');
  if (openP1 > 0) sheet.getRange(7, 2).setBackground('#FADBD8').setFontColor('#C0392B');
  if (openP2 > 0) sheet.getRange(8, 2).setBackground('#FCF3CF').setFontColor('#B7950B');

  // Breakdown by Project
  const projHeaderRow = 14;
  sheet.getRange(projHeaderRow, 1, 1, 2).setValues([['Breakdown by Project', 'Ticket Count']]);
  sheet.getRange(projHeaderRow, 1, 1, 2).setBackground('#2C3E50').setFontColor('#FFFFFF').setFontWeight('bold');
  const projEntries = Object.keys(byProject).sort().map((k) => [k, byProject[k]]);
  if (projEntries.length > 0) {
    sheet.getRange(projHeaderRow + 1, 1, projEntries.length, 2).setValues(projEntries);
  }

  // Breakdown by Status
  const stCol = 4;
  sheet.getRange(projHeaderRow, stCol, 1, 2).setValues([['Breakdown by Status', 'Ticket Count']]);
  sheet.getRange(projHeaderRow, stCol, 1, 2).setBackground('#2C3E50').setFontColor('#FFFFFF').setFontWeight('bold');
  const stEntries = Object.keys(byStatus).sort().map((k) => [k, byStatus[k]]);
  if (stEntries.length > 0) {
    sheet.getRange(projHeaderRow + 1, stCol, stEntries.length, 2).setValues(stEntries);
  }

  sheet.setColumnWidth(1, 260);
  sheet.setColumnWidth(2, 110);
  sheet.setColumnWidth(3, 340);
  sheet.setColumnWidth(4, 220);
  sheet.setColumnWidth(5, 110);
}

/**
 * Sets up a daily automatic sync trigger at 18:00 Vietnam time.
 */
function setupDailyAutoSync() {
  removeDailyAutoSync(true);
  ScriptApp.newTrigger('syncNickScaliJira').timeBased().everyDays(1).atHour(18).create();
  SpreadsheetApp.getUi().alert('✅ Đã bật tự động đồng bộ mỗi ngày lúc 18:00 (giờ VN)!');
}

/**
 * Removes any existing daily sync triggers.
 */
function removeDailyAutoSync(silent) {
  ScriptApp.getProjectTriggers().forEach((t) => {
    if (t.getHandlerFunction() === 'syncNickScaliJira') ScriptApp.deleteTrigger(t);
  });
  if (!silent) {
    SpreadsheetApp.getUi().alert('🛑 Đã tắt lịch tự động đồng bộ hằng ngày.');
  }
}

