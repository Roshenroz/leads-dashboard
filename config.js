// Public configuration of the leads dashboard. Nothing here is a secret:
// the ids below only work for a user who signs in with a company account that has access.
window.LEADS_CONFIG = {
  // Entra app registration (single tenant, SPA). Registered by Yael with admin@; ids sent by אביטל 01.12.
  clientId: "e3fd9490-c4be-4975-8c1f-8756be0a5097",
  tenantId: "d339c356-8196-4c1d-beef-49d432cbfb53",
  redirectUri: "https://roshenroz.github.io/leads-dashboard/",
  scopes: ["User.Read", "Files.ReadWrite.All"],
  // "מעקב לידים- שיווק.xlsx"
  driveId: "b!qP_ZVmLkL0ye5-0tabv7WLm_zJhIo9ZOgjWdiPkfKSZ4VuT0ScnmQavyLtw8bmVu",
  itemId: "01XL42YJUOXGDLZU37TJBIZPGRQOEGCUPM",
  mainSheet: "מעקב לידים",
  notesSheet: "יומן הערות",
  autoRefreshMinutes: 15,
  // D-006 (אביטל 30.11): reasons for "לא רלוונטי", same wording and order as the dropdown in column M.
  // "אחר" also asks for a short text: M stays "אחר" and the text goes to the activity log.
  // 07.12 (אביטל): + "בחר קבלן אחר", "החליט לא לבנות" (before "אחר", which stays last).
  notRelevantReasons: ["מיקום", "מחיר", "שלב בתהליך", "בחר קבלן אחר", "החליט לא לבנות", "אחר"],
  // D-003 (01.12): the request queue, "דשבורדים/לידים/בקשות עדכון" in RoshDocs since 31.12 (D-037; same drive as the file).
  // "שמור" writes one small JSON file there; only the agent writes to the workbook.
  requestsFolderId: "01XL42YJXHLDEPWWMXG5E2Y3RAMHX2ITL5",
  // "העבר לאודו" (D-004 / odoo-sales-agent D-018). אביטל 06.12 09:17: shown to everyone who can edit in the dashboard
  // (write access to the request folder). usersSha256 (SHA-256 of the lower-case sign-in) is for limiting it again.
  // The agent opens the opportunity only after the grace period, and today only after her approval.
  odooMove: { everyone: true, usersSha256: [], graceMinutes: 5 },
  // D-014 (אביטל 10.12 11:18): "מחיקת ליד" moves the lead to the "לידים שנמחקו" tab after a 5-minute cancel window.
  // Only אביטל, דלית, מיטל (14.12) and יעל (31.12, she manages the dashboard from now on) (SHA-256 of the lower-case sign-in, the same hashes as in reminders.people). The agent checks it too.
  deleteLead: { usersSha256: ["85b10da97ff14e227337f8e8f93ae9f6328d44d2a10691ebb7f08359b50350d1",
                              "1ce6de52d64fdc445441c4c5a08b2f0e4394461106333f6f76cc587be0e93454",
                              "735f2fd846f176c12d383f73eb73eb5e5991f784ca9aed75e97ed260224b4f0d",
                              "ccdd2248bbe266d4468d4cb1156f09ee46e3d0a3394fabf062d3d3a765b8c73a"], graceMinutes: 5 },
  // D-018 (אביטל 14.12 12:18): the "לידים קרים" row was shown only to her while she tried it. 20.12 08:53: shown to everyone.
  // usersSha256 (SHA-256 of the lower-case sign-in) is for limiting it again.
  coldLeads: { everyone: true, usersSha256: ["85b10da97ff14e227337f8e8f93ae9f6328d44d2a10691ebb7f08359b50350d1"] },
  // D-021 (אביטל 17.12 10:46): who sees the "הזדמנויות" tab (odoo-opportunities D-008). Only her until 22.12 08:37 (D-027):
  // + יעל and איתי; 09:40: + דלית and מיטל. Same hashes. editSha256: who may edit it (אביטל, יעל, דלית); the others only view.
  // The agent checks it too (opps_requests.EDITORS).
  opportunities: { usersSha256: ["85b10da97ff14e227337f8e8f93ae9f6328d44d2a10691ebb7f08359b50350d1",
                                 "ccdd2248bbe266d4468d4cb1156f09ee46e3d0a3394fabf062d3d3a765b8c73a",
                                 "6c9209893e837d2dd189ba549d6c917171292e92ee41f0f1c96ffe912fbe4d10",
                                 "1ce6de52d64fdc445441c4c5a08b2f0e4394461106333f6f76cc587be0e93454",
                                 "735f2fd846f176c12d383f73eb73eb5e5991f784ca9aed75e97ed260224b4f0d",
                                 "42e7df5f4701212c806b37ecab978b49f91bb784e15a8d0f871848110f33e4cd",   // 30.12 (יעל): + דנה, view only
                                 "31216c5172fe18a85501c5a8027c18627ffdb8a8985ebd17de5783b5a0f2f96a"],   // 31.12 (יעל): + דבי, view only
                   editSha256: ["85b10da97ff14e227337f8e8f93ae9f6328d44d2a10691ebb7f08359b50350d1",
                                "ccdd2248bbe266d4468d4cb1156f09ee46e3d0a3394fabf062d3d3a765b8c73a",
                                "1ce6de52d64fdc445441c4c5a08b2f0e4394461106333f6f76cc587be0e93454"],
                   // 22.12 11:58 "רק יעל ואני": who has "העברה לאודו" in the opportunity card (the agent's ODOO_EDITORS)
                   odooSha256: ["85b10da97ff14e227337f8e8f93ae9f6328d44d2a10691ebb7f08359b50350d1",
                                "ccdd2248bbe266d4468d4cb1156f09ee46e3d0a3394fabf062d3d3a765b8c73a"], sheet: "הזדמנויות" },
  // D-027 (22.12 08:37): sign-ins listed here only read the leads, though they can write requests (for the opportunities).
  // The agent checks it too (LEADS_VIEW_ONLY). יעל was here until 10:04, when she got edit on the leads: nobody now.
  leadsViewOnly: { usersSha256: [] },
  // Reminders (D-010, אביטל 06.12). people: who can get a reminder; sha = SHA-256 of the lower-case sign-in, so the
  // dashboard knows "me" without publishing addresses. The agent keeps the same map (with the addresses) on the server.
  reminders: {
    sheet: "תזכורות",
    emailTime: "07:30",
    people: [
      { name: "צוות רושנרוז", sha: "85b10da97ff14e227337f8e8f93ae9f6328d44d2a10691ebb7f08359b50350d1" },
      { name: "יעל אוחנה דניאל", sha: "ccdd2248bbe266d4468d4cb1156f09ee46e3d0a3394fabf062d3d3a765b8c73a" },
      { name: "מיטל מילברג", sha: "735f2fd846f176c12d383f73eb73eb5e5991f784ca9aed75e97ed260224b4f0d" },
      { name: "דלית מילברג", sha: "1ce6de52d64fdc445441c4c5a08b2f0e4394461106333f6f76cc587be0e93454" },
      { name: "מוטי שושן", sha: "5d38628b7a810f0c1e9c3bf3d60ed03aad97b1a638e0468c63dbbafb832ed79f" },   // אביטל 08.12
      { name: "מיקה בר", sha: "7de30a9532a50a2838d722a4c8da47417f76d9aa34e8f4ffb1fd3c615e0d15ee" },   // אביטל 10.12
      { name: "גילי גורדון", sha: "e8892fca2591581fbecde714b8bd3d5312d991b180ee9c2f0ba72bb5c2b8e74a" },   // אביטל 24.12: edits the leads
    ],
  },
  // D-011 (אביטל 06.12 11:00): "אנשי מקצוע" leads hidden by default, with a view selector for them.
  // Switched on 07.12 (אביטל 08:20). Set to false to show everyone in one view again.
  professionalsView: true,
  // Lists for the edit form (אביטל 01.12 09:58). The dashboard is the single source of these lists.
  // contactPeople = the Odoo user names, so "אשת קשר בחברה" maps to the Odoo salesperson (odoo-sales-agent D-018).
  lists: {
    projectStatuses: ["הסדרה/חיפוש מגרש", "תכנון ראשוני", "מחכה להיתר", "מכרז קבלנים"],  // file wording (אביטל 03.12)
    // 10.12 (אביטל): + מוטי שושן (Odoo user), מיקה בר (not an Odoo user: a move leaves the salesperson empty, with a warning)
    contactPeople: ["יעל אוחנה דניאל", "מיטל מילברג", "דלית מילברג", "מוטי שושן", "מיקה בר"],
    // "מקור הגעה": the same values and order as the dropdown in column Z of the file (אביטל 03.12)
    sources: ["פייסבוק", "אינסטגרם", "גוגל", "אתר", "אירוע מקצועי", "הפניה אדריכל/ית", "הפניה לקוח", "הפניה עובד", "הפניה מפקח", "הפניה אחר"],
  },
};
