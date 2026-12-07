# 🇧🇷 Brazil Slangs

An informal dictionary of Brazilian Portuguese slang, idioms and regional words, made for foreigners who struggle to understand how Portuguese is really spoken across Brazil.

The goal is not to teach the whole language, but to help you with what textbooks usually skip: the regional variations. Each term comes with a clear English equivalent, so you can understand locals and use the expressions yourself when you visit.

## Features

- **Browse by region and state**: Southeast, Northeast, South, Central-West and North.
- **Instant search**: type a word in the search bar and jump straight to its entry.
- **Clear English equivalents** for every term.
- **Focus on hard-to-understand terms** that are really used by locals in each state.
- **Lightweight**: plain HTML, CSS and JavaScript, no frameworks or build step.

## Project structure

```
├── index.html          # Home page with the list of regions and states
├── html/               # One page per region (southeast, northeast, south, centerwest, north)
├── css/                # style.css (global) and content.css (region pages)
├── js/
│   ├── code.js         # Search bar logic
│   └── search-index.json  # Index of all terms (word + url)
└── img/
```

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

The `id` must match the anchor in the `url` (lowercase, no spaces or accents).

## Status

- ✅ Southeast, Northeast, South and Central-West
- 🚧 North (in progress)

## Built with

- **HTML5**: semantic structure, `dl`/`dt`/`dd` for the glossary entries and anchor IDs for deep linking (`south.html#cusco`).
- **CSS3**: Flexbox layout, CSS variables, sticky header, the `:target` pseudo-class to highlight the term you land on, and `scroll-margin-top` so entries aren't hidden under the fixed header.
- **JavaScript (vanilla)**: DOM manipulation, event listeners and the Fetch API, with no libraries or frameworks.
- **JSON**: a single `search-index.json` file that feeds the search bar.

## What I learned

- How to build a **client-side search** from scratch: loading a JSON index with `fetch`, filtering as the user types, and sorting results so terms that *start with* the query come first.
- How to organize a static site across **multiple pages and folders**, handling relative paths for CSS, JS and images.
- How to use **anchor links and `:target`** to take users directly to a specific entry.
- How to keep **content and search data in sync**, matching the element `id` with the `url` in the index.
- How to **research and curate content**: checking which words are really used in each state and writing clear English equivalents for them.
- Version control and publishing a project on **GitHub**.
## About

Made to help people understand Brazil one slang at a time.
