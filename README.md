# Redline — Blood donor matching website

An attractive, responsive front-end starter for a community blood donor directory. It runs locally in a browser with no build tools or accounts required.

## Open it

1. Extract the ZIP file.
2. Open `index.html` in a modern browser.
3. Search the sample directory, then use the registration form to add a donor.

## What is included

- Responsive landing page, directory, donor registration form, and safety note.
- Search by donor name or area and filter by blood group.
- Use quick blood group chips and save donors to a local shortlist.
- Responsive card animations and a more polished mobile layout.
- Contact actions open the phone dialer on supported devices.
- New registrations and saved donors are stored in the current browser using local storage.
- Fictional sample donor entries so the directory is populated for preview.

## Before using this as a real public service

This is a front-end demo, not a deployed service. Browser local storage is only visible on the same device and browser; it does not share registrations with other visitors. To serve real users, connect the forms and directory to a secure hosted backend (for example, Supabase or Firebase), add authentication and donor consent/verification flows, protect personal information, and provide tools for donors to update or remove their records. Ask a qualified local organization to review the medical and privacy requirements. The site does not confirm compatibility, eligibility, or availability; blood banks and hospitals must handle screening and matching.

## Files

- `index.html` — page structure and content
- `styles.css` — responsive design and visual styling
- `app.js` — search, sample data, and local registration behavior
