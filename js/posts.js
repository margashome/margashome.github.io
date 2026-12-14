/**
 * Central blog post registry for margashome.github.io.
 * To publish a new blog entry:
 *   1. Create your HTML article inside /blog/ (you can copy an existing post).
 *   2. Add a new metadata object at the top of window.BLOG_POSTS below.
 * Both the homepage preview and /blog/ archive update automatically.
 */
window.BLOG_POSTS = [
  {
    slug: "german-b1-daily-ai-study-system",
    url: "blog/german-b1-daily-ai-study-system.html",
    title: "From Rusty A1 to German B1 in 12 Months: Building a Daily AI-Powered Study System",
    date: "2026-12-14",
    dateLabel: "December 14, 2026",
    readTime: "6 min read",
    category: "Learning & AI",
    tags: ["German", "Language Learning", "AI", "Gemini Live", "Self-Study", "Productivity"],
    excerpt:
      "How I structured a 12-month daily German course targeting B1 certification using an AI tutor, persistent progress tracking, and Gemini Live for speaking—and my honest thoughts on how much you still need a human teacher.",
    highlights: [
      { key: "Target", value: "German B1 (Goethe / ÖSD / telc)" },
      { key: "Cadence", value: "52 Weeks · 3-Phase Ramp-Up" },
      { key: "Voice Practice", value: "Gemini Live + DW Nicos Weg" },
      { key: "Checkpoint", value: "Week 1 · Wochentest 1: 77%" }
    ]
  },
  {
    slug: "reviving-decade-old-motorola-phones",
    url: "blog/reviving-decade-old-motorola-phones.html",
    title: "Breathing New Life Into Decade-Old Motorola Phones: From Drawer Junk to Custom iPod & De-Googled LineageOS",
    date: "2026-12-09",
    dateLabel: "December 9, 2026",
    readTime: "6 min read",
    category: "Retro Tech & Android",
    tags: ["Android", "Motorola", "iPod", "LineageOS", "microG", "ADB / Fastboot", "Retro Tech", "AI"],
    excerpt:
      "How two forgotten Moto G smartphones from 2015 and 2016 were transformed into a custom 52.8 KB native iPod Classic MP3 player and a clean, de-Googled LineageOS + microG phone—all over a single USB cable.",
    highlights: [
      { key: "Moto G3 (2015)", value: "52.8 KB Native MotoPod" },
      { key: "Storage Freed", value: "266 MB → 3.0 GB" },
      { key: "Moto G4 (2016)", value: "LineageOS 14.1 + microG" },
      { key: "Workflow", value: "100% Over USB (ADB / Fastboot)" }
    ]
  },
  {
    slug: "tello-pilot-ps5-dualsense",
    url: "blog/tello-pilot-ps5-dualsense.html",
    title: "Building My Own DJI Tello Android Flight App — And Flying It with a PS5 DualSense Controller",
    date: "2026-12-04",
    dateLabel: "December 4, 2026",
    readTime: "7 min read",
    category: "Hardware & Mobile",
    tags: ["Android", "Kotlin", "Jetpack Compose", "DJI Tello", "PS5 DualSense", "AI"],
    excerpt:
      "Creating TelloPilot — a native Kotlin + Jetpack Compose flight controller with raw UDP & 0xCC binary protocol support, hardware H.264 decoding, offline ML Kit tracking, PS5 DualSense control, and the four real-world bugs hit on the first test flights.",
    highlights: [
      { key: "Stack", value: "Kotlin · Jetpack Compose" },
      { key: "Protocols", value: "UDP SDK & 0xCC Binary" },
      { key: "On-Device AI", value: "ML Kit + ZNCC Tracker" },
      { key: "Controller", value: "PS5 DualSense (BT / USB-C)" }
    ]
  }
];
