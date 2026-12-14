// ─────────────────────────────────────────────────────────────
//  Lesson Review – settings  (the only file you need to edit)
// ─────────────────────────────────────────────────────────────
window.REVIEW_CONFIG = {
  // Paste your Google Apps Script "Web app" URL here (ends in /exec).
  // Leave it empty to try the page in demo mode (notes stay in this browser only).
  API_URL: "https://script.google.com/macros/s/AKfycbyi8V3h3QVYzdgdxW5qyHz8RUAML3X68MjD6P9B-t13J8IU-Z-DH7fy_L2QLwyvS2o/exec",

  // Text shown in the header.
  BRAND: "IFI",
  SUBTITLE: "Lesson Review",

  // Main colour of buttons, markers and highlights.
  ACCENT: "#F2389E",

  // Used only in demo mode (when API_URL is empty).
  // With API_URL set, lessons come from the "Lessons" tab of your Google Sheet.
  DEMO_LESSONS: [
    {
      id: "demo",
      title: "Demo lesson",
      module: "Module 1 · Lesson 0",
      video: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
      description: "A sample video so you can try the page."
    }
  ]
};
