# NH Device Assigning Sheets Script
**Automates the addition and removal of students on the [NH New Student Device Assigning](https://docs.google.com/spreadsheets/d/1IImvtHPcEeLf3RMU0EPMJ73vM8sb2jzlVZ23X_5PydA/edit?gid=1575631158#gid=1575631158) Sheet using data from the official NH student info emails.** This AppsScript Sheets project is designed to create a user-friendly experience for configuring and running the script directly from a Google Sheet.

## Setup
When accessing the script through the default [NH New Student Device Assigning](https://docs.google.com/spreadsheets/d/1IImvtHPcEeLf3RMU0EPMJ73vM8sb2jzlVZ23X_5PydA/edit?gid=1575631158#gid=1575631158) Sheet, no setup should be necessary. Simply use the buttons available at the top of the Sheet to configure and run the script.

> [!WARNING]
Script may not work as intended if setting up from a new Sheet. Manually setup with caution.

Additional setup is required when setting up this project with a Sheet that is different from the default. One way is by [assigning file functions to buttons](https://support.google.com/docs/thread/26326035?hl=en&msgid=26366917), like is done in the default Sheet. Feel free to customize the Sheet and/or scripts to fit any desired outlook or design. There are also ways to setup the script programatically, which can be configured through additional menus in the Sheet or through macros.

## Notes
- This script's functionality is based very specifically on the formatting of Jess' update emails, so if that format changes, this script is most definitely going to break.
- There may be any number of emails assigned to the input label before the script is run.
- Gmail and Google Sheets need not be open during the execution of this script, given that:
    1.) The input label exists in Gmail and is the same as the "inputLabelName"
    2.) Emails are assigned the input label (or else nothing will happen!!)
    3.) The Sheet ID and Sheet Name are correctly reflected in this script.
- Filters in Gmail--if configured correctly--can make labelling automatic!

## Changelog
Access legacy changelogs in the [`CHANGELOG.md`](./CHANGELOG.md) file.

##  Test methods
To test out different methods, use the test methods in the [`testMain.gs`](./testMain.gs) file.
