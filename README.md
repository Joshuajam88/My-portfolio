# Frontend developer portfolio

A dark, responsive React portfolio starter with an interactive project carousel, skills list, learning journey, and contact section.

## Run locally

1. Install Node.js if needed.
2. In this folder, run `npm install`.
3. Run `npm run dev` and open the local address Vite prints.

## Personalize it

- The portfolio now uses the public GitHub profile name Joshua James and links the project slider to the public repositories visible on that profile.
- Update the project descriptions or technology tags in the `projects` array near the top of `src/main.jsx` if you want to add context beyond the repository metadata.
- Edit `knownSkills` and `learningSkills` to match your experience. The visible repository languages include HTML, CSS, and JavaScript. Supabase is listed as a current learning focus.
- Replace the email placeholder and add your LinkedIn profile URL in the contact section.

The project slider has previous/next buttons, clickable slide indicators, and left/right keyboard controls. The layout supports mobile screens and reduced-motion preferences.

## Publish at `joshuajam88.github.io`

1. Create or open the GitHub repository named `Joshuajam88.github.io`.
2. Put the contents of this folder at the repository root, including `index.html`, `src/`, and `.github/`.
3. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
4. Push the files to the `main` branch. The workflow in `.github/workflows/deploy.yml` builds the React site and publishes it.
5. Check the **Actions** tab for a successful “Deploy portfolio to GitHub Pages” run. The site may take a short time to appear after the first deployment.

The GitHub Pages 404 goes away once the root repository has an `index.html` and the Pages deployment succeeds.
