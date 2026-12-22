# NautilusClaw — learning world

A static bilingual family learning experience with 30 prepared adventures in six worlds. No AI API, online account, third-party tracking script, or new paid service. The optional local PIN and time limit are convenience controls, not secure authentication or OS parental controls.

- `/`: public homepage
- `/app`: interactive learning adventures with choice questions and real local completion
- `/parent`: age, time, microphone and optional PIN settings; device-local progress
- `/privacy`: explanation of actual data handling

Voice playback requires an installed local voice. Recognition is disabled unless the adult opts in and the browser confirms local recognition availability. No cloud fallback is attempted. The previous browser storage is not read, migrated, or cleared by the app. Clear site data in the browser to erase old records.

Service worker precaches all public app resources. Vercel clean URLs serve the static pages. Canonical and sitemap use the verified production hostname, nautilusclaw.com.
