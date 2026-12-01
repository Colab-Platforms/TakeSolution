/**
 * TAKE Careers -> Google Sheet + Google Drive
 * Paste this whole file into the Google Sheet: Extensions -> Apps Script, then Deploy as a Web app.
 * Each application from takelimited.com/careers/apply becomes a new row in the "Applications" tab,
 * and the résumé is saved in the Google Drive folder "TAKE Careers – Résumés" (link in the row).
 */
const SHEET_NAME = 'Applications';
const FOLDER_NAME = 'TAKE Careers – Résumés';
const HEADERS = ['Date', 'Full Name', 'Email', 'Country Code', 'Mobile Number', 'Location', 'Position', 'Job Type', 'Qualification', 'Portfolio', 'Résumé'];
const REQUIRED = ['Full Name', 'Email', 'Mobile Number', 'Location', 'Position', 'Qualification'];
const MAX_BYTES = 5 * 1024 * 1024;

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (data._honey) return out_({ ok: true }); // spam bot filled the hidden field

    const missing = REQUIRED.filter((k) => !String(data[k] || '').trim());
    if (missing.length) return out_({ ok: false, error: 'Please fill in: ' + missing.join(', ') + '.' });
    if (!data.resume || !data.resume.data) return out_({ ok: false, error: 'Please attach your résumé.' });
    if (!/\.(pdf|docx?)$/i.test(data.resume.name || '')) return out_({ ok: false, error: 'Please attach your résumé as a PDF or Word file.' });

    const bytes = Utilities.base64Decode(data.resume.data);
    if (bytes.length > MAX_BYTES) return out_({ ok: false, error: 'Your résumé must be smaller than 5 MB.' });

    const fileName = (clean_(data['Full Name']) + ' – ' + data.resume.name).slice(0, 200);
    const file = folder_().createFile(Utilities.newBlob(bytes, data.resume.type || 'application/octet-stream', fileName));

    const row = [new Date()].concat(HEADERS.slice(1, -1).map((k) => clean_(data[k])), [file.getUrl()]);
    sheet_().appendRow(row);
    return out_({ ok: true });
  } catch (err) {
    console.error(err);
    return out_({ ok: false, error: 'We could not save your application. Please try again.' });
  }
}

// a quick check in the browser: opening the web app address shows this message
function doGet() {
  return out_({ ok: true, message: 'TAKE careers form is connected.' });
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sh;
}

function folder_() {
  const found = DriveApp.getFoldersByName(FOLDER_NAME);
  return found.hasNext() ? found.next() : DriveApp.createFolder(FOLDER_NAME);
}

// text from the form, made safe for a spreadsheet (a value starting with = + - @ is never run as a formula)
function clean_(v) {
  const s = String(v == null ? '' : v).trim().slice(0, 1000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
