function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const responses = data.responses;

    const ss = SpreadsheetApp.openById("1uscEauMUEwlYTaYHukdgtUWeuplpsZ27kSBlNaQzlKY");
    const sheet = ss.getSheetByName("Sheet1");
    if (!sheet) {
      Logger.log("❌ Sheet not found");
      return ContentService.createTextOutput("❌ Sheet not found");
    }

    const header = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const colIndex = header.indexOf("Response");
    if (colIndex === -1) {
      Logger.log("❌ 'Response' column not found.");
      return ContentService.createTextOutput("❌ 'Response' column not found.");
    }

    const responseCol = colIndex + 1;
    const numRows = sheet.getLastRow() - 1;
    const padded = responses.concat(Array(Math.max(0, numRows - responses.length)).fill(""));

    const range = sheet.getRange(2, responseCol, padded.length, 1);
    const values = padded.map(r => [r]);  // Convert to column format

    range.setValues(values);

    return ContentService.createTextOutput("✅ Responses updated.");
  } catch (err) {
    Logger.log("❌ Error: " + err.toString());
    return ContentService.createTextOutput("❌ Error: " + err.toString());
  }
} 



// mukulyayadav  marketing_academy  krunal_pandya










// support@onbikes  magunhonda