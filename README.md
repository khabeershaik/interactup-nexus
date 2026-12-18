# InteractUp Nexus

An independent entry for the InteractUp Nexus Website Reimagination Challenge. This is a redesign concept, not the official InteractUp website.

## What it does
- Browse and filter nine InteractUp programs. Each First Visit Plan explains what to expect, what to prepare, and the official next step.
- Try optional microphone-free speaking practice. Plans saved on the device stay in that browser.
- Browse source-checked online hackathons from external organizers, with eligibility, registration deadlines in IST, and official links. Listings are curated, not an automatic feed, and disappear after their listed deadline.
- Find separate routes for colleges and potential partners. The site does not register anyone.

## Run locally
Serve the `dist` directory with any static HTTP server, for example:

```sh
python3 -m http.server 8000 --directory dist
```

Open `http://localhost:8000/`. No dependencies, backend, API keys, or environment variables are required. The application uses HTML, CSS, JavaScript modules, SVG, and browser storage. Its primary organization sources are [InteractUp](https://interactup.in/) and [University Immersion](https://interactup.in/immersion.html). Event records link to their source organizers in the app.

Development used AI assistance; any hackathon entry should disclose the tools and actual team contributions.
