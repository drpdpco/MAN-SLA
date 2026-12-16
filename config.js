/* MAN-SLA settings.
   apiUrl: the Google Apps Script web app link (ends in /exec). See SETUP.txt.
   While it is empty, the app runs in DEMO MODE: sample accounts, and data stays in the visitor's own browser.
   Admin emails are not set here: type them in the "Settings" tab of the Google Sheet. */
window.MAN_CONFIG = {
  apiUrl: "https://script.google.com/macros/s/AKfycbwb3buWX7yDC0N3Fw_FK20IUaXRCXWGbvnxCo7YNC3IxIQF4f-p2Q-eV4Tdu97CMJ8E/exec",

  // Shown on the sign-in page and the top bar, e.g. "Dr. Panjabrao Deshmukh Polytechnic, Amravati"
  institute: "Dr. Panjabrao Deshmukh Polytechnic, Amravati",

  // Programs (branches) that study Management. Students choose one when they register;
  // teachers choose one in the menu and then see only that program's students.
  // Keep the names exactly the same once students have registered.
  programs: ["Computer Engineering", "Civil Engineering", "Electronics Engineering"]
};
