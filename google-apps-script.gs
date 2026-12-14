/**
 * Crown Digital - Google Apps Script Receiver
 * Target Spreadsheet: "Crown Digital - Client Inquiries"
 * Spreadsheet ID: 1n-vU42P1nfyeXUO-XG2Y4JSfrjv4qALVbu8E1Cejs-0
 *
 * Setup Instructions:
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this code and click Deploy -> New deployment -> Web app.
 * 3. Set "Execute as" = Me, and "Who has access" = Anyone.
 * 4. Copy the Web App URL and paste it into the website's "Google Sheet Connection Settings".
 */

function doPost(e) {
  var sheet = SpreadsheetApp.openById("1n-vU42P1nfyeXUO-XG2Y4JSfrjv4qALVbu8E1Cejs-0").getSheets()[0];

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Timestamp",
      "Full Name",
      "Work Email",
      "Company / Website",
      "Package Tier",
      "Currency",
      "Project Brief"
    ]);
  }

  var data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    new Date(),
    data.fullName || "",
    data.workEmail || "",
    data.companyWebsite || "",
    data.packageTier || "",
    data.currency || "USD",
    data.projectBrief || ""
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ status: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}
