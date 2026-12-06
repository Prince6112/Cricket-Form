// Paste the Google Apps Script "Web app" URL here after deploying apps-script/Code.gs.
// While this is empty the form runs in DEMO mode: nothing is saved anywhere,
// and the live ticker shows only the league messages (no player names).
window.CCL_CONFIG = {
  SCRIPT_URL: "https://script.google.com/macros/s/AKfycbw8ru0Y_sWUyWXQMeq8lDnlrxrXZGgGGI1RnPNPDH3_-JjyFW_F9GaSsueOM2PJt09D/exec",
  EVENT_START: "2027-02-05T08:00:00+05:30",

  // Title sponsor. Leave name empty to show "To be announced".
  // For a logo, put the image in assets/ (e.g. assets/sponsor.webp) and set LOGO to that path.
  TITLE_SPONSOR: {
    NAME: "Majestique Landmarks",
    LOGO: "",
    TAGLINE: "Preeti & Kailash Mundada"
  },

  // All other sponsors, shown under the title sponsor in the "Our Sponsors" card.
  // icon: an emoji; role: the sponsorship; names: one or more names.
  SPONSORS: [
    { icon: "🤝", role: "Team Sponsors", names: [
      "Dimple & Sanjay Jain",
      "Anuradha & Kalpesh Bhutada",
      "Trupti & Mukund Mundada",
      "Shweta & Sushant Palesha",
      "Anita & Mangesh Karwa",
      "Mehul Shah"
    ] },
    { icon: "👕", role: "Jersey Sponsor",       names: ["Neeta & Bhushan Semlani"] },
    { icon: "🪙", role: "Toss Ka Boss Sponsor", names: ["Sakshi & Ankit Rathi"] },
    { icon: "🏏", role: "Balls Sponsor",        names: ["Sneha & Vinay Sancheti"] },
    { icon: "💥", role: "8 Ka Dum Sponsor",     names: ["Amruta & Jinesh Shingavi"] },
    { icon: "🏆", role: "Trophy Sponsor",       names: ["Neelam & Mahavir Nagori"] },
    { icon: "✨", role: "Magical Sponsor",      names: ["Nidhi & Shritam Navandar"] }
  ],

  // Team owners, shown in the gold "Team Owners" band. Until names are added it says "Announcing soon".
  // Example: TEAM_OWNERS: ["Mr. Rohit Jethale", "Mr. Amit Shah"],
  TEAM_OWNERS: ["Manibhadra Royals", "R N Fighters", "Mundada Mavericks", "Cosmos Commandos", "EMKE Invincibles", "Stonewater Icons"],

  // Total jerseys available. When set (e.g. 99), the jersey board says "Sirf N jersey bachi!"
  // and shows empty hangers for the jerseys still free. 0 = no limit, it counts jerseys taken instead.
  TOTAL_JERSEYS: 0,

  // Sample players shown in the LIVE band and on the jersey board until real registrations come in.
  // Real players always show first. Once HIDE_SAMPLES_AFTER real players have registered,
  // the samples disappear by themselves. To remove them sooner, delete the lines below.
  // playing: "Playing" or "Non-playing". role: Batter, Bowler, All-rounder or Wicket-keeper.
  SAMPLE_PLAYERS: [],
  HIDE_SAMPLES_AFTER: 10,

  // How often (seconds) the live ticker checks for new registrations.
  TICKER_REFRESH: 30
};
