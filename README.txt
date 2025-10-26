Grinds Site — Static (Formspree or Netlify Forms)
====================================================

1) Replace placeholders:
   - index.html: action="https://formspree.io/f/YOUR_FORM_ID" with your real Formspree endpoint
   - privacy.html / thanks.html: update email address
   - <meta og:url> and og:image if desired

2) Deploy options:
   • GitHub Pages
     - Create a new repo, push these files, enable Pages from the repo settings (main branch / root).
   • Netlify
     - Drag & drop the folder onto https://app.netlify.com/ or link a repo.
     - If you want Netlify Forms instead of Formspree:
       * Replace the <form> in index.html with the commented Netlify version.
       * Add a /thanks.html page (already included).
       * Netlify will capture submissions in the dashboard.

3) Anti‑spam
   - Honeypot input and simple “3 + 4” check are included on the client.
   - You can add reCAPTCHA if needed (Netlify supports an easy setup).

4) Custom domain
   - GitHub Pages or Netlify can connect to your domain (e.g., grinds.ie).

5) Editing copy
   - All sections live in index.html; styles in styles.css.

6) Accessibility & SEO
   - Landmarks, labels, alt colours, and JSON‑LD included.
   - Keep colour contrast; test on mobile.

Good luck!
