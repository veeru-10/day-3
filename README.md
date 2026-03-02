GitHub User Fetch

Small client-side app to fetch and display GitHub user profiles.

Features
- Search GitHub users by username
- Displays avatar, name, followers, following, and public repos
- Persists last fetched profile in `localStorage`

Usage
- Open [index.html](index.html) in your browser (or run with Live Server).
- Enter a GitHub username and click `Search`.

Files
- index.html — UI
- script.js — fetch + render logic
- style.css — basic styling

Notes
- Watch GitHub API rate limits for unauthenticated requests.
- Edit `script.js` to change the displayed fields or add error handling.
