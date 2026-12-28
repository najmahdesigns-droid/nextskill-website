/* ============================================================
   NEXTSKILL.PH: THE TWELVE MONTHLY STOPS (CABIN WINDOWS)

   TO PUBLISH A MONTH: change its status to "available", then fill in
   title, description, url and buttonText. Save and redeploy. Done.

   status:
     "upcoming"     sealed, shows the "Still under wraps" message
     "coming-soon"  sealed, but shows your previewContent as a teaser
     "revealed"     shows eyebrow, title, hook and description early; the lesson isn't open yet
     "available"    window shade is up and links to the lesson
     "archived"     an earlier month, still open and still linked

   KEEP SECRETS OUT OF THIS FILE. Visitors can read it. Do not type a
   future title or lesson here until you are ready for people to see it.

   illustration: name of a drawing in js/art.js (jan, feb ... dec)
   releaseDate:  "YYYY-MM-DD", or "" when it isn't decided
   ============================================================ */
window.NEXTSKILL_CHALLENGES = [
  { month: "January",   year: 2027, releaseDate: "2027-01-05", status: "revealed", teaser: "Open the window to reveal",
    eyebrow: "\u2708\uFE0E First destination \u2022 January 2027",
    title: "Build Your Own AI Command Center",
    hook: "What if you could build your own second brain?",
    description: [
      "Your notes are scattered across different apps. Your favorite prompts are buried in old conversations. Your saved resources are everywhere.",
      "This January, we're bringing everything together.",
      "Learn how to personalize your AI assistant, organize your digital knowledge, and build your own interactive dashboard using AI, even without prior coding experience."
    ],
    illustration: "jan", url: "", buttonText: "", previewContent: "" },
  { month: "February",  year: 2027, releaseDate: "", status: "upcoming", teaser: "Mystery challenge",
    title: "", description: "", illustration: "feb", url: "", buttonText: "", previewContent: "" },
  { month: "March",     year: 2027, releaseDate: "", status: "upcoming", teaser: "Mystery challenge",
    title: "", description: "", illustration: "mar", url: "", buttonText: "", previewContent: "" },
  { month: "April",     year: 2027, releaseDate: "", status: "upcoming", teaser: "Mystery challenge",
    title: "", description: "", illustration: "apr", url: "", buttonText: "", previewContent: "" },
  { month: "May",       year: 2027, releaseDate: "", status: "upcoming", teaser: "Mystery challenge",
    title: "", description: "", illustration: "may", url: "", buttonText: "", previewContent: "" },
  { month: "June",      year: 2027, releaseDate: "", status: "upcoming", teaser: "Mystery challenge",
    title: "", description: "", illustration: "jun", url: "", buttonText: "", previewContent: "" },
  { month: "July",      year: 2027, releaseDate: "", status: "upcoming", teaser: "Mystery challenge",
    title: "", description: "", illustration: "jul", url: "", buttonText: "", previewContent: "" },
  { month: "August",    year: 2027, releaseDate: "", status: "upcoming", teaser: "Mystery challenge",
    title: "", description: "", illustration: "aug", url: "", buttonText: "", previewContent: "" },
  { month: "September", year: 2027, releaseDate: "", status: "upcoming", teaser: "Mystery challenge",
    title: "", description: "", illustration: "sep", url: "", buttonText: "", previewContent: "" },
  { month: "October",   year: 2027, releaseDate: "", status: "upcoming", teaser: "Mystery challenge",
    title: "", description: "", illustration: "oct", url: "", buttonText: "", previewContent: "" },
  { month: "November",  year: 2027, releaseDate: "", status: "upcoming", teaser: "Mystery challenge",
    title: "", description: "", illustration: "nov", url: "", buttonText: "", previewContent: "" },
  { month: "December",  year: 2027, releaseDate: "", status: "upcoming", teaser: "The final reveal",
    title: "", description: "", illustration: "dec", url: "", buttonText: "", previewContent: "" }
];
