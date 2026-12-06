---
name: Facet
blurb: Snipping Tool replacement that doesn’t make you wait
summary: "A replacement for Windows 11’s Snipping Tool, with the same keys and no wait. It takes screenshots and short screen recordings, marks them up and reads their text, and it’s free and open source."
featured: true
kind: product
status: live
date: 2026-12-05
version: 0.1.2
repo: candygoogy/facet
license: MIT or Apache-2.0
runsOn: Windows 11 22H2 or later (x64)
os: "Windows 11"
category: UtilitiesApplication
# Off the map until its station is built (Docs\candygoogy\map\BACKLOG.md).
onMap: false
stack: [Rust, GPUI, Direct2D]
story:
  why: "What I like about Snipping Tool is that it does what I ask and nothing else. What annoys me is that it’s sometimes slow. So I made the same simple tool, with the same keys and the same quick editing, that doesn’t make me wait. On my PC, Facet’s capture screen is up 13.8 ms after Win+Shift+S, less than one frame at 60 Hz. Snipping Tool’s takes 121 ms."
  hard: "Making a key press only have to show something. Facet stays loaded in the background with its renderer ready and a hidden capture window for each monitor already made, so Win+Shift+S only paints the frozen screen into them and shows them. While you hold Win+Shift, it gets the screen copy ready for the S that usually follows. Because the screen is frozen at the key press, open menus and tooltips stay in the shot, and you can select inside the Start menu, Search and the notification centre."
  promise: "It never goes online: no update check, no telemetry, no account, no cloud upload and no AI services. Every Windows setting it changes is recorded with its old value and put back when you switch the feature off or uninstall it, and Snipping Tool stays installed and untouched. It isn’t affiliated with Microsoft."
links:
  source: https://github.com/candygoogy/facet
images: []
page:
  checksTitle: What it does
  usesTitle: How you use it
  bandLink: "What Facet does, and how it handles privacy"
  checks:
    - name: Screenshots
      text: "A rectangle, a window, a whole screen or a freeform shape, to the clipboard and, unless you turn that off, your Screenshots folder as PNG or JPEG. Holding Ctrl brings up a magnifier on the pixel under the corner you’re placing."
    - name: Quick markup
      text: "Pen, highlighter, eraser and shapes, and blur, pixelate or a black box for what should stay private, on the selection before anything is copied. The editor adds crop, zoom and a colour picker."
    - name: Text
      text: "Windows’ own recogniser reads the words on a capture and what a QR code holds, and can cover every email address or phone number. The Text extractor, Win+Shift+T, needs no capture."
    - name: Screen recording
      text: "MP4 at 60 or 30 frames per second, with system sound and the microphone, on Win+Shift+R. The clip window trims to an exact frame and makes GIFs, and a recording cut short by a crash still plays."
    - name: Fits into Windows
      text: "Mica, dark and light mode and your accent colour, and Windows’ Animation effects setting. Captures are sharp across monitors with different scaling, and Narrator reads the capture screen’s bars."
    - name: Scripts
      text: "Scripts and launchers can call facet.exe to take a capture, with a delay if you like, start a recording, or pause and resume Facet’s keys."
  uses:
    - text: "Install it for your Windows user only, with no admin prompt. The installer isn’t code-signed, so SmartScreen asks first: More info, then Run anyway. To be sure it’s the published file, verify your download with its signed checksums."
      link:
        text: "verify your download"
        href: https://github.com/candygoogy/facet#verify-your-download
    - text: "Choose on the Welcome page which keys Facet takes over and whether it starts at sign-in. Until you click Done or close the page, it takes no key and changes no Windows setting."
    - text: "Press Win+Shift+S, drag over what you want, then Enter to copy it, Ctrl+S to save it under a name you choose, or Esc to close."
    - text: "To remove it, use Windows’ Installed apps. The uninstaller puts back every Windows setting Facet changed and asks whether to delete your Facet settings too."
  privacy: "Facet’s own code never opens a network connection. It doesn’t check for updates, send telemetry or upload crash reports, and it uses no online service. A QR code’s link opens in your browser only when you click it.\n\nHome and Settings are built with GPUI, which brings an HTTP client interface with it. Facet leaves that on GPUI’s default, which fails every request, and no HTTP or TLS code is compiled in.\n\nFacet keeps no history of your captures. Its settings, the record of the Windows settings it changed and its logs stay on your PC, and the logs never hold window titles, recognised text or clipboard contents."
---
