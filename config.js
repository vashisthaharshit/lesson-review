// ─────────────────────────────────────────────────────────────
//  Lesson Review – settings  (the only file you need to edit)
// ─────────────────────────────────────────────────────────────
window.REVIEW_CONFIG = {
  // Paste your Google Apps Script "Web app" URL here (ends in /exec).
  // Leave it empty to try the page in demo mode (notes stay in this browser only).
  API_URL: "https://script.google.com/macros/s/AKfycbwh2JCtJmx0dutrkIuSDcdT39s2JRsw3Rak7n_X2rBqyqH5bWphyKybKzzXdAZMnUQ/exec",
 
  // Google Drive videos: your Cloudflare Worker address (see SETUP.md, "Drive video streamer").
  // This is the reliable way to play Drive videos with automatic timestamps.
  VIDEO_PROXY: "https://lesson-video.vashistha-harshit2002.workers.dev/",
 
  // Optional backup for Drive videos: a Google API key.
  // With it, Drive videos play in the page and notes pin to the exact time / jump back.
  // Without it, Drive videos still play, but the client types the time of each note by hand.
  DRIVE_API_KEY: "AIzaSyBkFqxqEwrSUJFDObF5tTLyFP0MeHJjXww",
 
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
      video: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",  // a Drive "Anyone with the link" URL works too
      description: "A sample video so you can try the page."
    }
  ]
};
 
