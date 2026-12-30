# Taxsutra TMS

A browser-based tax file management demo built with React and Vite.

## Run locally

```sh
npm install
npm run dev
```

Use `npm run lint` and `npm run build` to validate changes.

## Local demo storage

- User profile details are stored in this browser's local storage.
- Password values are used only while completing the form and are not saved.
- Uploaded files are stored in this browser's IndexedDB and can be filtered and downloaded from the Download page.
- Clearing this site's browser data removes its saved users and files. Data is not shared across browsers or devices.

This project does not include server-side authentication or authorization. The role switcher is for previewing views only and must not be used as access control for real users or sensitive data.
