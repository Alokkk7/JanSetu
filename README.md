# JanSetu — Citizen Grievance Portal

**JanSetu** is a responsive frontend prototype for a citizen-centric municipal grievance portal. It enables residents to report neighbourhood civic issues, automatically route complaints to the appropriate ward officer, and track resolution progress with built-in 72-hour escalation support.

** Features

- **Civic Service Categories:** Quick-select reporting across six common urban issues—**Sanitation**, **Roads**, **Drainage**, **Encroachment**, **Stray Animals**, and **Noise**—with automatic form pre-filling.
- **Grievance Registration & Auto-Routing:** Captures ward number (`Ward 01`–`Ward 06`), issue category, location/landmark, detailed description, and citizen name, automatically assigning the corresponding department officer.
- **Unique Tracking ID Generation:** Generates collision-checked tracking IDs (`JS-2026-XXXX`) upon submission and persists records in browser `localStorage`.
- **Live Complaint Tracking & 72-Hour Escalation:** Look up any complaint by ID to inspect elapsed hours and assigned officer details. Complaints unresolved after **72 hours** unlock a one-click **Escalate to Zonal Commissioner** action (testable immediately with preloaded sample ID `JS-2026-1042`).
- **Citizen Rights Charter Timeline:** Visualizes the expected four-stage resolution lifecycle from registration to escalation.
- **Responsive Design:** Adapts cleanly across desktop, tablet, and mobile viewports with a collapsible mobile navigation menu.

## Tech Stack

- **Structure:** HTML5 (`index.html`)
- **Styling:** Vanilla CSS3 (`style.css`) with CSS custom properties, CSS Grid, Flexbox, keyframe animations, and responsive media queries
- **Interactivity & Persistence:** Vanilla JavaScript (`script.js`) using DOM manipulation and Web Storage API (`localStorage`)

## Project Structure

```text
JanSetu/
├── index.html    # Semantic page layout, service cards, grievance form, and tracking UI
├── style.css     # Theme variables, layout grids, animations, and mobile breakpoints
├── script.js     # Form handling, officer routing, ID generation, tracking, and escalation logic
└── README.md     # Project documentation
