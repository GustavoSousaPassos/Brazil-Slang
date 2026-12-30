# 🇧🇷 Brazil Slangs

An informal dictionary of Brazilian Portuguese slang, idioms and regional words, made for foreigners who struggle to understand how Portuguese is really spoken across Brazil.

The goal is not to teach the whole language, but to help you with what textbooks usually skip: the regional variations. Each term comes with a clear English equivalent, so you can understand locals and use the expressions yourself when you visit.

## Features

- **Browse by region and state**: Southeast, Northeast, South, Central-West and North, each page with an index of its states.
- **Instant search**: type a word in the search bar and jump straight to its entry, from any page of the site, including the home page.
- **Clear English equivalents** for every term.
- **Focus on hard-to-understand terms** that are really used by locals in each state.
- **Lightweight**: plain HTML, CSS and JavaScript, no frameworks or build step.

## Project structure

```
├── index.html             # Home page with the list of regions and states (must stay in the root for GitHub Pages)
├── html/                  # One page per region (southeast, northeast, south, centerwest, north) and about.html
├── css/                   # style.css (global), content.css (region pages) and about-content.css (about page)
├── js/
│   ├── code.js            # Search bar logic
│   └── search-index.json  # Index of all terms (word + url)
└── img/
```

## How the search works

The search bar is shared by every page, but the pages live in different folders (`index.html` in the root, all the others inside `html/`). To make the same script work everywhere, `code.js` builds its paths from **its own location** instead of from the page that loaded it:

```js
const SCRIPT_URL = document.currentScript.src;
const JSON_URL = new URL("search-index.json", SCRIPT_URL); // js/search-index.json
const HTML_BASE = new URL("../html/", SCRIPT_URL);         // html/
```

Each `url` in `search-index.json` is therefore written **relative to the `html/` folder** (for example, `south.html#cusco`), and the script turns it into a full link, so the results open the right page whether you search from the home page or from a region page. It also works on GitHub Pages, even when the site is served from a sub-path like `/repo-name/`.

## Adding a new term

1. Add the entry to the region page, inside the right state:

   ```html
   <dt id="cusco" class="word-term">Cusco</dt>
   <dd class="desc-term">A dog; mutt; pooch.</dd>
   ```

2. Add it to `js/search-index.json` so it shows up in the search:

   ```json
   { "word": "Cusco", "url": "south.html#cusco" }
   ```

The `id` must match the anchor in the `url` (lowercase, no spaces or accents), and the page name in the `url` is relative to the `html/` folder.

## Status

- ✅ Content complete for all five regions: Southeast, Northeast, South, Central-West and North.
- ✅ Search working from every page, including the home page.
- ✅ About page.

## Built with

- **HTML5**: semantic structure, `dl`/`dt`/`dd` for the glossary entries and anchor IDs for deep linking (`south.html#cusco`).
- **CSS3**: Flexbox layout, CSS variables, sticky header, the `:target` pseudo-class to highlight the term you land on, and `scroll-margin-top` so entries aren't hidden under the fixed header.
- **JavaScript (vanilla)**: DOM manipulation, event listeners, the Fetch API and the `URL` API, with no libraries or frameworks.
- **JSON**: a single `search-index.json` file that feeds the search bar.
- **GitHub Pages**: free static hosting, with the home page in the repository root.

## What I learned

- How to build a **client-side search** from scratch: loading a JSON index with `fetch`, filtering as the user types, and sorting results so terms that *start with* the query come first.
- How to organize a static site across **multiple pages and folders**, handling relative paths for CSS, JS and images.
- How **relative paths depend on where the page is**, and how to solve it with `document.currentScript` and `new URL()`, so one script works for pages in the root and in subfolders, locally and on GitHub Pages.
- How to use **anchor links and `:target`** to take users directly to a specific entry.
- How to keep **content and search data in sync**, matching the element `id` with the `url` in the index.
- How to **research and curate content**: checking which words are really used in each state and writing clear English equivalents for them.
- How to write for **readers who aren't developers**, with an About page that explains the project in plain language.
- Version control and publishing a project on **GitHub** and **GitHub Pages**.

## Roadmap

- [ ] Make the layout fully responsive for mobile
- [ ] Keyboard navigation (arrow keys) for the search results
