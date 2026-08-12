/**
 * RSVP -> Google Sheet
 * Աղաս & Մարիամ · 12.09.2026
 *
 * Setup (2 minutes):
 *   1. Create a new Google Sheet (sheets.new).
 *   2. Extensions -> Apps Script. Delete whatever is in the editor.
 *   3. Paste this whole file, then click Save.
 *   4. Deploy -> New deployment -> gear icon -> Web app
 *        Execute as:      Me
 *        Who has access:  Anyone            <- must be "Anyone", not "Anyone with Google account"
 *      Deploy -> Authorize access -> pick your account -> Advanced ->
 *      "Go to <project> (unsafe)" -> Allow.   (It is your own script; this warning
 *      is Google's standard notice for scripts that aren't published publicly.)
 *   5. Copy the Web app URL (ends in /exec) and send it to Claude.
 *
 * After any edit to this file: Deploy -> Manage deployments -> pencil ->
 * Version: New version -> Deploy. Otherwise the old code keeps running.
 */

var SHEET_NAME = 'RSVP';

var HEADERS = [
  'Ամսաթիվ',
  'Անուն',
  'Պատասխան',
  'Հյուրերի քանակ',
  'Այլ հյուրեր',
  'Մաղթանք'
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);                    // two guests submitting at once won't collide
  try {
    var sheet = getSheet_();
    var d = (e && e.parameter) || {};

    sheet.appendRow([
      new Date(),
      d['Անուն']            || '',
      d['Պատասխան']         || '',
      d['Հյուրերի քանակ']   || '',
      d['Այլ հյուրեր']      || '',
      d['Մաղթանք']          || ''
    ]);

    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput('error: ' + err);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('ok');
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length)
         .setFontWeight('bold')
         .setBackground('#EFE9E1');
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 150);   // Ամսաթիվ
    sheet.setColumnWidth(2, 200);   // Անուն
    sheet.setColumnWidth(3, 170);   // Պատասխան
    sheet.setColumnWidth(5, 260);   // Այլ հյուրեր
    sheet.setColumnWidth(6, 320);   // Մաղթանք
  }
  return sheet;
}

/**
 * Optional: run this once from the editor (Run -> testRow) to check that a row
 * lands in the sheet before wiring up the website. Delete the test row after.
 */
function testRow() {
  doPost({ parameter: {
    'Անուն': 'ՏԵՍՏ',
    'Պատասխան': 'Այո՛, կլինեմ',
    'Հյուրերի քանակ': '2',
    'Այլ հյուրեր': 'ՏԵՍՏ 2',
    'Մաղթանք': 'ստուգում'
  }});
}
