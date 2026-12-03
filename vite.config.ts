import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// On GitHub Actions the site is served from https://<user>.github.io/FASTag_web/,
// so assets must be prefixed with the repository name. Locally we serve from '/'.
const isGithubActions = process.env.GITHUB_ACTIONS === 'true';

export default defineConfig({
  base: isGithubActions ? '/FASTag_web/' : '/',
  plugins: [react(), tailwindcss()],
});
