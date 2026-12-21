# MoRAL Lab website

Hugo source for **MoRAL Lab — Multimodal & Resource Adaptive Learning Lab**, an academic research-group website designed for GitHub Pages.

This repository contains the complete custom theme. It does not download a separate theme during deployment, so keep and upload the entire `themes/aster-lab/` directory.

For GitHub publishing instructions, read [GITHUB_DEPLOYMENT.md](GITHUB_DEPLOYMENT.md).

## 1. What is included

The website provides:

- A responsive homepage with a lab introduction, latest news, and navigation cards.
- News archive and individual local news pages.
- Publications with search and filters.
- Local publication pages with authors, Cite popup, BibTeX, PDF, Code, Dataset, Project, and DOI links when available.
- Local author profiles that automatically list each author's publications.
- People sections for current members, KTP associates, long-term visitors, past members, and collaborators.
- Research directions and grant information.
- Prospective-student and outreach pages.
- A custom responsive Hugo theme in `themes/aster-lab/`.
- Automatic GitHub Pages deployment in `.github/workflows/hugo.yml`.

## 2. Project structure

```text
.
├── .github/workflows/hugo.yml       # Builds and deploys the site
├── content/                         # Hugo pages and local detail-page records
│   ├── authors/
│   ├── news/
│   ├── outreach/
│   ├── people/
│   ├── position/
│   ├── publications/
│   └── research/
├── data/                            # Main editable site content
│   ├── author_links.yml
│   ├── authors.yml
│   ├── grants.yml
│   ├── news.yml
│   ├── publications.yml
│   ├── research.yml
│   └── team.yml
├── static/                          # Files copied directly into the built site
│   └── publications/                # Individual and combined BibTeX files
├── themes/aster-lab/                # Custom templates, CSS, and JavaScript
├── hugo.toml                        # Site identity, navigation, and global links
└── README.md
```

Hugo generates the finished static website inside `public/`. That directory is temporary and is intentionally excluded by `.gitignore`.

## 3. Run the site locally

### Step 1: Install Hugo Extended

Install Hugo Extended version `0.115.2` or newer. See the official [Hugo installation guide](https://gohugo.io/installation/).

On macOS with Homebrew:

```bash
brew install hugo
```

Confirm the installation:

```bash
hugo version
```

The result should contain the word `extended`.

### Step 2: Open the project directory

```bash
cd /path/to/moral-lab
```

Run all Hugo commands from the directory containing `hugo.toml`.

### Step 3: Start the preview

```bash
hugo server -D
```

Open:

```text
http://localhost:1313/
```

Leave the terminal running. Hugo automatically rebuilds and refreshes the site after most saved changes. Stop it with `Ctrl+C`.

### Step 4: Test a production build

```bash
hugo --gc --minify --cleanDestinationDir
```

Run this before uploading important changes. A successful build finishes without an error.

## 4. Change the lab name and global details

Edit `hugo.toml`.

Important fields:

```toml
baseURL = "https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/"
title = "MoRAL Lab"

[params]
  description = "Your lab description."
  university = "Your university"
  department = "Your department"
  email = "your.email@example.edu"
  scholar = "https://scholar.google.com/..."
  github = "https://github.com/..."
  linkedin = "https://linkedin.com/in/..."
```

The `baseURL` must end with `/`. The GitHub workflow also obtains the deployment URL automatically, but keeping this value accurate is useful for local production builds.

## 5. Change the navigation menu

The `[menu]` entries in `hugo.toml` control the main menu.

```toml
[[menu.main]]
  name = "People"
  url = "/people/"
  weight = 50
```

- `name` is the visible label.
- `url` is the local page path.
- `weight` controls ordering; lower numbers appear first.

Restart `hugo server` after changing `hugo.toml`.

## 6. Edit people

Edit `data/team.yml`. Each person is one YAML record.

```yaml
- name: Example Researcher
  group: current
  initials: ER
  image: https://example.com/photo.jpg
  author: https://example.com/author/example-researcher/
  role: PhD researcher
  tone: sage
  focus: Multilingual speech recognition
  links:
    - label: Homepage
      url: https://example.com/
    - label: Google Scholar
      url: https://scholar.google.com/
    - label: LinkedIn
      url: https://linkedin.com/in/example/
```

Supported organisation fields include:

- `group: current` — current member.
- `group: past` — past member. Use `next_role`, `next_organisation`, and optionally `next_url` to show where they went immediately after leaving the lab.
- `group: collaborator` — collaborator.
- `ktp: true` — show in KTP associates.
- `also_current: true` — also show a KTP associate under current members.
- `visitor: true` — show under long-term visitors.
- `collaborator_period: present`, `phd`, or `ms` — collaborator subgroup.

The `author` value connects a person to their local author page. Existing author mappings are stored in `data/authors.yml`.

### Add or change profile links

Links displayed on local author pages are stored in `data/author_links.yml`:

```yaml
Example Researcher:
  homepage: https://example.com/
  scholar: https://scholar.google.com/
```

## 7. Edit publications

Publication metadata is stored in `data/publications.yml`.

```yaml
- year: 2026
  type: conference
  journal: Proceedings of Example Conference
  title: An Example Research Paper
  authors: Example Researcher, Second Author
  url: publications/example-2026-paper/
  slug: example-2026-paper
  pdf: https://example.com/paper.pdf
  code: https://github.com/example/project
  dataset: https://example.com/dataset
  project: https://example.com/project
  doi: https://doi.org/10.xxxx/example
```

Only include `pdf`, `code`, `dataset`, `project`, or `doi` when the resource exists.

To add a complete publication:

1. Add its record to `data/publications.yml`.
2. Choose a unique lowercase `slug` containing letters, numbers, and hyphens.
3. Set `url` to `publications/SLUG/`.
4. Create `content/publications/SLUG/index.md`:

   ```yaml
   ---
   title: "An Example Research Paper"
   publication_slug: "example-2026-paper"
   ---
   ```

5. Create `static/publications/SLUG/cite.bib` containing the publication's BibTeX.
6. If an author should be clickable, add their source-to-local mapping in `data/authors.yml` and create their file under `content/authors/`.
7. Preview the Publications page, the publication page, the Cite popup, and every linked author page.

The combined file `static/publications/all-publications.bib` powers “Download all BibTeX.” Update it when adding or removing publications.

## 8. Edit news

News metadata is stored in `data/news.yml`.

```yaml
- date: "2026-08-04"
  date_label: "04 Aug 2026"
  type: Publication
  title: Example news title
  summary: A short description of the update.
  url: news/example-news/
  slug: example-news
```

Also create `content/news/example-news/index.md`:

```yaml
---
title: "Example news title"
news_slug: "example-news"
---
```

The homepage automatically uses the newest records from `data/news.yml`.

## 9. Edit research and grants

- Research directions: `data/research.yml`
- Grant records: `data/grants.yml`
- Research page title and description: `content/research/_index.md`

Preserve YAML indentation. Use spaces, not tabs.

## 10. Edit page titles and descriptions

Each section has an `_index.md` file, for example:

```text
content/people/_index.md
content/outreach/_index.md
content/position/_index.md
content/publications/_index.md
```

Example:

```yaml
---
title: "People"
description: "Researchers and collaborators in the lab."
---
```

Some detailed page text is implemented directly in the theme templates under `themes/aster-lab/layouts/`.

## 11. Change colours, spacing, or layout

The principal files are:

- `themes/aster-lab/static/css/reference.css` — shared interior-page design, people, research, grants, dialogs, and responsive rules.
- `themes/aster-lab/static/css/home.css` — homepage layout.
- `themes/aster-lab/static/css/publications.css` — publication archive styling.
- `themes/aster-lab/static/css/main.css` — original shared component styles.
- `themes/aster-lab/static/js/main.js` — navigation, filtering, Cite popup, and copy behavior.
- `themes/aster-lab/layouts/` — Hugo HTML templates.

Global design colours are CSS variables near the beginning of `reference.css`:

```css
:root {
  --accent: #9a253b;
  --accent-strong: #bb2f48;
  --paper: #faf8f7;
  --ink: #211a1b;
}
```

After changing CSS or JavaScript, increment the version text in `themes/aster-lab/layouts/_default/baseof.html`, such as changing `moral-4` to `moral-5`. This prevents browsers from showing an older cached file.

## 12. Add images

For images stored in the repository:

1. Put the file in `static/images/`.
2. Use a web-friendly filename such as `example-researcher.jpg`.
3. Compress large photographs before committing them.
4. Reference the published image path in the relevant data record.

The current people-card design displays portraits as circles. Use a square or nearly square source image with the face near the centre.

## 13. Safe editing workflow

For each change:

1. Start `hugo server -D`.
2. Edit one relevant data, content, style, or template file.
3. Save the file and check the affected page locally.
4. Test both a wide desktop window and a narrow mobile window.
5. Check local links, author links, Cite, Copy, and Download when relevant.
6. Run `hugo --gc --minify --cleanDestinationDir`.
7. Commit and push the source changes.

## 14. Common problems

### Page Not Found

- Confirm the page has an `_index.md` or `index.md` under `content/`.
- Confirm the slug in the content file matches the slug in its data record.
- Restart Hugo after changing configuration.

### Styles or JavaScript look old

- Hard-refresh the browser.
- Increment the asset version in `baseof.html`.

### YAML build error

- Check indentation.
- Quote text containing `:` when necessary.
- Do not use tabs.
- Ensure every list item begins with `-` at the correct indentation.

### Images do not appear

- Confirm the image URL is reachable.
- Check spelling and filename case.
- Remember that GitHub Pages paths are case-sensitive.

### GitHub deployment fails

See [GITHUB_DEPLOYMENT.md](GITHUB_DEPLOYMENT.md), then check the repository's **Actions** tab for the failing step.

## Add activity and conference photos

The Gallery page (`/gallery/`) displays photos from `data/gallery.yml`.
Put image files in `static/images/gallery/`, then add records such as:

```yaml
- title: "Conference presentation"
  event: "Conference 2026"
  category: "Conferences"
  date: "2026-11-17"
  location: "City, Country"
  image: "images/gallery/conference-presentation.jpg"
  alt: "A lab member presenting their research to conference attendees."
  caption: "Describe the event and the people pictured."
```

Add further records starting with `- title:`. Use the same `event` value for all photos from one event. If omitted, `category` is used as the event name. The carousel shows one event at a time in the order listed in the YAML file. Use the arrows, left/right keyboard keys or swipe to change events. Click a photo to enlarge it, then browse continuously through all events. Press Escape or the close button to return to the current photo’s event. Use descriptive alt text and compressed JPEG or WebP files.
