// @ts-nocheck
// Google Apps Script for Nipuni & Rajitha's wedding invitation.
// Saves RSVPs and wishes into separate tabs, creating each tab with headers.

var SPREADSHEET_ID = '1xZGIj-7QHMPFobXOhDnjhP-d3SBq_qTEEmqM-J-m3CY';

// Each tab: its headers, and the form fields that fill the columns after Timestamp.
var TABS = {
  RSVP: {
    headers: ['Timestamp', 'Full Name', 'Guests', 'Dietary Notes', 'Attendance'],
    fields: ['name', 'guests', 'dietary', 'attendance']
  },
  Wishes: {
    headers: ['Timestamp', 'Guest Name', 'Message'],
    fields: ['name', 'message']
  }
};

// Run this once from the editor: it asks for permission and creates both tabs.
function setup() {
  var spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  Object.keys(TABS).forEach(function (tabName) {
    getOrCreateTab(spreadsheet, tabName);
  });
}

// Receives the RSVP and wishes forms from the website.
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);

    var data = (e && e.parameter) || {};
    if (!TABS.hasOwnProperty(data.sheet)) {
      throw new Error('Unknown sheet: ' + data.sheet);
    }
    if (!data.name) {
      throw new Error('Name is required');
    }

    var tab = getOrCreateTab(SpreadsheetApp.openById(SPREADSHEET_ID), data.sheet);
    var values = TABS[data.sheet].fields.map(function (field) {
      return asPlainText(data[field]);
    });
    tab.appendRow([new Date()].concat(values));
    SpreadsheetApp.flush();

    return jsonResponse({ result: 'success' });
  } catch (error) {
    return jsonResponse({ result: 'error', error: String(error) });
  } finally {
    lock.releaseLock();
  }
}

// Open the web app URL in a browser to check that it is running.
function doGet() {
  return jsonResponse({ result: 'success', message: 'Wedding form endpoint is running.' });
}

function getOrCreateTab(spreadsheet, tabName) {
  var headers = TABS[tabName].headers;
  var tab = spreadsheet.getSheetByName(tabName) || spreadsheet.insertSheet(tabName);

  if (tab.getLastRow() === 0) {
    tab.appendRow(headers);
    tab.getRange(1, 1, 1, headers.length)
      .setFontWeight('bold')
      .setFontColor('#ffffff')
      .setBackground('#722F37');
    tab.setFrozenRows(1);
    tab.setColumnWidths(1, headers.length, 180);
  }
  return tab;
}

// Stops text such as "=..." or "+..." from being run as a spreadsheet formula.
function asPlainText(value) {
  var text = String(value || '').trim();
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
