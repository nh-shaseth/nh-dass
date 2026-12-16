/**
 * @name            Test New & Leaving Student Automation Script
 * @description     Used for testing methods from the file `main.gs`
 */

/**
 * Helper method for testing whether the given 'actual' value matches the 'expected' value, otherwise logs an error.
 * 
 * @param   {mixed}   actual    The value to check
 * @param   {mixed}   expected  The expected value to be returned from actual
 * @return  {mixed}
 */
function assertEqual(actual, expected) {
    if (actual !== expected) {
        throw new Error(`Given value "${actual}" does not match expected value "${expected}".`);
    } else {
        Logger.log(true);
        return true;
    }
}

/**
 * Logs the current global variables and what they are set to
 * 
 * @return {undefined}
 */
function getCurrentConfigSettings() {
  Logger.log(globals.getProperties());
}

/**
 * Put borders around each entry in the given row
 *
 * @param {Array} row The given row to be bordered
 * @returns {undefined}
 */
function borderRow(row) {
  const sheet = SpreadsheetApp.openById(sheetId).getSheetByName('Test');
  const rowLen = sheet.getRange(sheet.getLastRow(), 1, 1, row.length);
  rowLen.setBorder(true, true, true, true, true, true, "black", SpreadsheetApp.BorderStyle.SOLID);
}

/**
 * Clears all content off the Sheet (including formatting and everything else!), except for the Table.
 * 
 * @return {undefined}
 */
function clearSheetContent() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Test"); // Change to your sheet name
  const firstRow = sheet.getFrozenRows() + 1;
  const lastRow = sheet.getLastRow();
  sheet.deleteRows(firstRow, lastRow);
}

/**
 * Test runScript() method
 * 
 * @return {mixed}
 */
function testRunScript() {
  return assertEqual(runScript(), undefined);
}

// function setDefaultConfigSettings() {
//   globals.setProperties({
//     sheetId: SpreadsheetApp.getActiveSpreadsheet().getId() ?? "1IImvtHPcEeLf3RMU0EPMJ73vM8sb2jzlVZ23X_5PydA", // Sheet "New NH Students and Device Assigning"
//     inputLabelName: 'Input',
//     outputLabelName: 'Output',
//     skipOutput: false,
//     addBorders: true,
//     highlightRows: true,
//     highlightColor: '#f4cccc'
//   });
// }

/**
 * Test setup() method
 * 
 * @return {undefined}
 */
function testSetup() {
  // Pre-setup configurations
  displayUserAlert('System message', 'Appending pre-setup global configuration setting variables to next available row.');
  const sheet = SpreadsheetApp.openById(sheetId).getSheetByName('Test');
  const listPreSetupGlobals = [
    globals.getProperty('inputLabelName'),
    globals.getProperty('outputLabelName'),
    globals.getProperty('skipOutput'),
    globals.getProperty('addBorders'),
    globals.getProperty('highlightRows'),
    globals.getProperty('highlightColor'),
  ];
  sheet.appendRow(listPreSetupGlobals);
  borderRow(listPreSetupGlobals);

  // Setup
  displayUserAlert('System message', 'Running setup script.');
  setup();

  // Post-setup configurations
  displayUserAlert('System message', 'Setup completed. Appending post-setup global configuration setting variables to next available row.');
  const listPostSetupGlobals = [
    globals.getProperty('inputLabelName'),
    globals.getProperty('outputLabelName'),
    globals.getProperty('skipOutput'),
    globals.getProperty('addBorders'),
    globals.getProperty('highlightRows'),
    globals.getProperty('highlightColor'),
  ];
  sheet.appendRow(listPostSetupGlobals);
  borderRow(listPostSetupGlobals);
  displayUserAlert('System message', 'Test complete.');
}

/**
 * Test upsertStudentRow() method
 * 
 * @return {mixed}
 */
function testUpsertStudentRow() {
  return assertEqual(upsertStudentRow(), undefined);
}
