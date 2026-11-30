// Public configuration of the leads dashboard. Nothing here is a secret:
// the ids below only work for a user who signs in with a company account that has access.
window.LEADS_CONFIG = {
  // Entra app registration (single tenant, SPA). Filled in after אביטל registers the app.
  clientId: "",
  tenantId: "",
  redirectUri: "https://roshenroz.github.io/leads-dashboard/",
  scopes: ["User.Read", "Files.ReadWrite.All"],
  // "מעקב לידים- שיווק.xlsx"
  driveId: "b!aRb-rAG-Zkqm4xhPuOy1mGHlvAKVw1hJuj0CzrQDQrtX-xX0BpxBRb4cNtFjHVEl",
  itemId: "01WVZSGPSFMM2JF7U2E5B3JM2E6OGWDEI5",
  mainSheet: "מעקב לידים",
  notesSheet: "יומן הערות",
  autoRefreshMinutes: 15,
};
