# Kavin K.V. — React Portfolio

A responsive black-and-gold portfolio built with React, Vite and Lucide icons.

## Run locally

1. Install Node.js (LTS).
2. Extract this folder.
3. Open a terminal in this folder and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Add your profile photo

Place your portrait image in `public/` and name it exactly:

`profile.webp`

Recommended: a clear, well-lit, portrait-oriented JPG. The site currently shows a designed initials placeholder until `public/profile.jpg` is added.

## Resume

The supplied resume is included as `public/KAVIN_K_V_RESUME.pdf` and linked from the navigation.

## Update your details

Edit the `profile`, `projects`, `skills`, `experience`, `education` and `certifications` data near the top of `src/App.jsx`.

## Production build

```bash
npm run build
npm run preview
```

The generated production site is in `dist/`. Deploy the project to Vercel or Netlify by importing the repository.

## Notes

- Content is based on the resume supplied in the conversation.
- Project repository/demo buttons are not shown because repository URLs for individual projects were not provided.
- The contact links use the email, phone, LinkedIn and GitHub details in the resume.
