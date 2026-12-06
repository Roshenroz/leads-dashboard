// Public configuration of the leads dashboard. Nothing here is a secret:
// the ids below only work for a user who signs in with a company account that has access.
window.LEADS_CONFIG = {
  // Entra app registration (single tenant, SPA). Registered by Yael with admin@; ids sent by אביטל 01.12.
  clientId: "e3fd9490-c4be-4975-8c1f-8756be0a5097",
  tenantId: "d339c356-8196-4c1d-beef-49d432cbfb53",
  redirectUri: "https://roshenroz.github.io/leads-dashboard/",
  scopes: ["User.Read", "Files.ReadWrite.All"],
  // "מעקב לידים- שיווק.xlsx"
  driveId: "b!aRb-rAG-Zkqm4xhPuOy1mGHlvAKVw1hJuj0CzrQDQrtX-xX0BpxBRb4cNtFjHVEl",
  itemId: "01WVZSGPSFMM2JF7U2E5B3JM2E6OGWDEI5",
  mainSheet: "מעקב לידים",
  notesSheet: "יומן הערות",
  autoRefreshMinutes: 15,
  // D-006 (אביטל 30.11): reasons for "לא רלוונטי", same wording and order as the dropdown in column M.
  // "אחר" also asks for a short text: M stays "אחר" and the text goes to the activity log.
  notRelevantReasons: ["מיקום", "מחיר", "שלב בתהליך", "אחר"],
  // D-003 (01.12): the request queue, team@'s OneDrive → "דשבורדים/בקשות עדכון" (same drive as the file).
  // "שמור" writes one small JSON file there; only the agent writes to the workbook.
  requestsFolderId: "01WVZSGPRZTWB3NU67S5EY7Z2J7ODGHPHE",
  // "העבר לאודו" (D-004 / odoo-sales-agent D-018). אביטל 06.12 09:17: shown to everyone who can edit in the dashboard
  // (write access to the request folder). usersSha256 (SHA-256 of the lower-case sign-in) is for limiting it again.
  // The agent opens the opportunity only after the grace period, and today only after her approval.
  odooMove: { everyone: true, usersSha256: [], graceMinutes: 5 },
  // Lists for the edit form (אביטל 01.12 09:58). The dashboard is the single source of these lists.
  // contactPeople = the Odoo user names, so "אשת קשר בחברה" maps to the Odoo salesperson (odoo-sales-agent D-018).
  lists: {
    projectStatuses: ["הסדרה/חיפוש מגרש", "תכנון ראשוני", "מחכה להיתר", "מכרז קבלנים"],  // file wording (אביטל 03.12)
    contactPeople: ["יעל אוחנה דניאל", "מיטל מילברג", "דלית מילברג"],
    // "מקור הגעה": the same values and order as the dropdown in column Z of the file (אביטל 03.12)
    sources: ["פייסבוק", "גוגל", "אתר", "אירוע מקצועי", "הפניה אדריכל/ית", "הפניה לקוח", "הפניה עובד", "הפניה מפקח", "הפניה אחר"],
  },
};
