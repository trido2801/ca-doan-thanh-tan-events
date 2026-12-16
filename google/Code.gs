function doGet() {
  const book = SpreadsheetApp.openById('1pJJOq-2W55_tYFmvERws8Lg7GkO0D66bO-aarv4VGXU');
  const sheet = book.getSheets()[0];
  const values = sheet.getRange(1, 1, Math.max(1, sheet.getLastRow()), 2).getValues();
  const headers = values.shift();
  if (headers[0] !== 'Timestamp' || headers[1] !== 'Họ và Tên') throw Error('Kiểm tra cột A:B');
  const rows = values.filter(([time, name]) => time || name).map(([time, name]) => {
    if (!(time instanceof Date) || typeof name !== 'string' || !name.trim()) throw Error('Kiểm tra thời gian và tên');
    return {registeredAt: time.toISOString(), fullName: name.trim()};
  });
  const url = sheet.getFormUrl();
  const form = url ? FormApp.openByUrl(url).getPublishedUrl() : '';
  return ContentService.createTextOutput(JSON.stringify({rows, form})).setMimeType(ContentService.MimeType.JSON);
}