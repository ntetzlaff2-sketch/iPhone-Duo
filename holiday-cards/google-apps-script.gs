/**
 * Christmas Card List: saves each form entry as a row in this Google Sheet.
 *
 * Setup (about 5 minutes; full steps are in README.md):
 *   1. Make a new Google Sheet. Choose Extensions > Apps Script.
 *   2. Replace everything in Code.gs with this file and click Save.
 *   3. Choose Deploy > New deployment > Web app.
 *        Execute as:      Me
 *        Who has access:  Anyone
 *   4. Copy the Web app URL into SCRIPT_URL in index.html.
 *
 * The sheet stays private. Visitors can only add rows; they can never read them.
 */

const SHEET_NAME = "Addresses";
const HEADERS = [
  "Submitted", "First name", "Last name", "Name on envelope", "Household",
  "Street", "Apt / unit", "City", "State", "ZIP", "Country",
  "Email", "Phone", "Note", "Mailing label"
];
const FIELDS = [
  "first", "last", "addressee", "household",
  "street", "street2", "city", "state", "zip", "country",
  "email", "phone", "note"
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const data = JSON.parse(e.postData.contents);
    if (data.website) return reply({ ok: true }); // spam trap

    for (const f of ["first", "last", "addressee", "street", "city", "state", "zip"]) {
      if (!clean(data[f])) return reply({ ok: false, error: "missing " + f });
    }

    const sheet = getSheet();
    const values = FIELDS.map(f => clean(data[f]));
    const label = [
      clean(data.addressee),
      clean(data.street) + (clean(data.street2) ? ", " + clean(data.street2) : ""),
      clean(data.city) + ", " + clean(data.state) + " " + clean(data.zip),
      /^(us|usa|united states( of america)?)?$/i.test(clean(data.country)) ? "" : clean(data.country).toUpperCase()
    ].filter(Boolean).join("\n");

    sheet.appendRow([new Date()].concat(values, [label]).map(safe));
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Opening the Web app URL in a browser just shows that it's running.
function doGet() {
  return ContentService.createTextOutput("🎄 Christmas card list is up and running.");
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#f4e9d8");
  }
  return sheet;
}

function clean(v) {
  return String(v == null ? "" : v).trim().slice(0, 500);
}

// Stop text that starts with = + - @ from being treated as a spreadsheet formula.
function safe(v) {
  return typeof v === "string" && /^[=+\-@]/.test(v) ? "'" + v : v;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
