Quick Netlify deploy for hasan.uz

1) Prepare
- Ensure the folder contains `index.html`, `JavaScript-13.css`, `JavaScript-13.js`, and `netlify.toml` (already added).

2) Deploy (drag & drop)
- Create a free account at https://app.netlify.com/
- In Netlify dashboard: Sites → New site → Deploy manually → Drag & Drop the `JavaScript-13` folder (or its zip)
- Netlify will publish a temporary subdomain like `your-site-name.netlify.app`.

3) Add custom domain `hasan.uz`
- In the Site settings → Domain management → Add custom domain → enter `hasan.uz`.
- Netlify will show DNS instructions. Follow one of these options:
  a) (Recommended) Change nameservers to Netlify DNS: update your registrar's nameservers to the ones Netlify provides. This lets Netlify manage root and `www` records and automatically provision HTTPS.
  b) Or keep registrar DNS: create records Netlify requests (usually a CNAME for `www` to `yoursite.netlify.app` and either ALIAS/ANAME for root or the A records Netlify lists). Use the exact values Netlify shows in the dashboard.

4) Enable HTTPS
- After DNS verification, in Netlify domain settings enable HTTPS (Netlify issues Let's Encrypt cert automatically).

5) Test
- Visit https://hasan.uz and https://www.hasan.uz to confirm the site loads and HTTPS is active.

Notes & troubleshooting
- If your registrar doesn't support ALIAS/ANAME, using Netlify DNS (nameserver change) is simplest.
- If DNS changes take time, wait up to 24 hours (usually much faster).
- If you prefer Git-based deploys, connect a GitHub repo and set the build/publish directory to `/`.

If you want, I can:
- Prepare a ZIP of the folder for drag-and-drop (I can create it locally if you want), or
- Provide exact DNS record examples once you create the Netlify site and share the values Netlify shows.
