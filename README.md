# Redevelopment Platform V2

A browser-based prototype for organising a cooperative housing society's redevelopment journey. The interface includes a 20-step roadmap, checklist progress, a society profile, a local document library, and progress reports.

## Run locally

1. Extract the project folder.
2. Open the folder in Visual Studio Code.
3. Start `index.html` with the Live Server extension (or serve the folder with any static HTTP server).
4. Use the top navigation to open Home, Roadmap, Dashboard, Documents, and Reports.

The project uses native HTML, CSS, and JavaScript ES modules. No build step or package installation is required.

## Current prototype features

- Responsive landing page and navigation.
- Seven redevelopment phases containing 20 roadmap steps.
- Checklist completion saved in browser `localStorage`.
- Society profile saved in browser `localStorage`.
- Dashboard metrics, phase progress, and recent activity.
- Document upload, category assignment, search, category filter, download, and delete.
- Reports page with CSV export and browser print / Save as PDF.

## Important prototype limitations

- Data is stored in the current browser profile only. It is not synchronised between users, devices, or browsers.
- Document files are stored as data URLs in `localStorage`, which has limited capacity. The demo limits each file to 1 MB. Storage may still fill up depending on browser limits and other site data.
- Do not upload confidential, personal, financial, legal, or otherwise sensitive society documents to this prototype.
- There is no authentication, role-based access, server-side validation, database, cloud file storage, audit trail, or backup.
- This application is an organisational aid, not legal, engineering, financial, planning, or statutory advice. Verify redevelopment requirements with qualified professionals and relevant authorities.

## Suggested production architecture

For a production deployment, add a secure backend API, authentication, role-based permissions, a relational database, private object storage for documents, server-side file validation and malware scanning, audit logging, backups, and deployment monitoring. Do not expose private documents through public URLs.

## Project structure

```text
Redevelopment-Platform-V2/
├── index.html
├── README.md
├── assets/
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── global.css
│   ├── layout.css
│   ├── components.css
│   └── pages.css
└── js/
    ├── app.js
    ├── config.js
    ├── components/
    ├── data/
    ├── pages/
    ├── services/
    └── utils/
```
