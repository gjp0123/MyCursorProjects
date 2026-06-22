# MyCursorProjects
My Projects in Cursor

## Personal Directory

A personal directory app to store and manage contacts for friends.

### Features
- **Add, edit, and delete contacts**
- **Per-contact fields:** First Name, Last Name, Address, Phone Number, Profile Picture, Birthday
- **Search** contacts by name, phone, or address
- **Profile picture** upload (stored as base64 in the browser)
- **Data persisted** in `localStorage` — no backend required

### Tech Stack
- React 19 + TypeScript
- Vite
- CSS (no external UI library)

### Getting Started

```bash
cd personal-directory
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```
