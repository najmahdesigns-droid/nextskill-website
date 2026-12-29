/* ============================================================
   NEXT SKILL: SITE SETTINGS
   This is the one file to edit for dates, links and switches.
   Everything here is PUBLIC. Never put API keys or tokens in it.
   Monthly folders live in js/challenges.js
   ============================================================ */
window.NEXTSKILL_CONFIG = {

  /* true  = shows the small "Preview mode" panel and lets you demo the form
     false = live site. Set this to false before you launch. */
  previewMode: false,

  /* ---------- Launch ---------- */
  // Empty = no date promised. The site says "January 2027", with no countdown or calendar button.
  // To bring both back, add a date and time with the Philippine offset: "2027-01-12T09:00:00+08:00"
  launchAt: "",
  // Shown when the countdown ends but January is not marked "available" yet.
  launchUpdateMessage: "It's launch day. January is getting its final touches, so check back shortly.",

  /* ---------- Registration ---------- */
  // GoHighLevel form "NextSkill 2027 Registration" (LaunchRx sub-account). While this is filled in, the live site
  // shows that form and the Kit settings below are ignored. Edit its fields in GoHighLevel > Sites > Forms.
  ghlFormId: "1pdxXOccyHNcVZ0SjW85",
  // Kit (kit.com). The number of the form that collects sign-ups: "NextSkill 2027 Registration".
  // It is public by design, not a password. Empty = the live form says registration isn't open yet.
  kitFormId: "10395001",
  // Keep the same as Kit: Form > Settings > Confirmation email.
  // true  = people must tap a button in Kit's email before they're on the list
  // false = "Auto-confirm new subscribers" is ticked in Kit
  confirmEmailRequired: false,
  // Not used. Your own backend for the site's built-in form, if you ever want one (see docs).
  registrationEndpoint: "",
  registrationSource: "nextskill-2027-landing",
  // Where people go after the backend ACCEPTS the registration.
  confirmationUrl: "welcome.html",
  // true = the GoHighLevel workflow "NextSkill 2027 - Welcome email" is published. The thank-you page then tells people to expect it.
  welcomeEmailActive: true,

  /* ---------- Links (empty = hidden on the page) ---------- */
  siteUrl: "https://nextskillph.com",
  privacyPolicyUrl: "privacy.html",
  termsUrl: "",
  contactUrl: "mailto:hello@launchremedy.com",            // a page, or "mailto:you@yourdomain.com"
  portfolioUrl: "",          // shows "Explore my work" in the About section
  socialLinks: [
    // { label: "Instagram", url: "https://..." },
  ],

  /* ---------- Founder ---------- */
  // Your photo on the passport page. Square works best, about 1000 x 1000px.
  founderPhoto: "assets/najmah.webp",
  founderPhotoAlt: "Najmah, founder of Next Skill",

  /* ---------- Switches ---------- */
  ticketIntroEnabled: true, // the boarding pass people see first, once per visit. false opens the page directly
  certificateFaqEnabled: true, // false removes the certificate question
  lateJoinCardEnabled: false, // true shows "Joining halfway through the year?" under the challenge board. Turn on once January has launched.

  /* ---------- Sharing ---------- */
  shareMessage: "I'm joining NextSkill 2027, a free year-long AI & Tech Build Challenge where we'll discover new skills and build practical projects every month.\n\nCome build with me!",
  calendar: {
    title: "NextSkill 2027: January unlocks",
    description: "The first NextSkill 2027 challenge unlocks today.",
    durationMinutes: 30
  }
};
