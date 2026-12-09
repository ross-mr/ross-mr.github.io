# Miranda Martínez · Academic website

A static Astro site with Markdown content, local fonts, and a persistent light/dark theme. The site has a homepage, research index and project pages, publications, about, CV and contact, and a favorite-papers shelf.

## Run locally

Use Node.js 24 and pnpm 11.25.0. If pnpm is unavailable and your Node installation includes npm, run `npm install --global pnpm@11.25.0`.

```sh
pnpm install --frozen-lockfile
pnpm dev --host 127.0.0.1
```

Open <http://127.0.0.1:4321/>. For a production build and local preview:

```sh
pnpm build
pnpm preview --host 127.0.0.1
```

While the development server is running, append `?font=avenir`, `?font=editorial` or `?font=instrument` to a page URL to compare type treatments. The default is Avenir Next with locally bundled Instrument Sans as a fallback. The editorial preview uses Iowan Old Style where available.

## Edit content

| Content | Location |
| --- | --- |
| Name, affiliation, bio, interests, contact and profiles | `src/content/profile/miranda.md` |
| Research projects | `src/content/research/*.md` |
| Publications | `src/content/publications/*.md` |
| Favorite papers | `src/content/favorites/*.md` |
| Theme and layout styles | `src/styles/site.css` |

Add approved portrait and CV files under `public/` and set `portrait` and `cv` in the profile Markdown to their relative paths, such as `images/portrait.jpg` and `files/miranda-martinez-cv.pdf`. Add verified profile or resource URLs to the relevant link entries. Links without URLs appear as unverified text. Publications can use `Published`, `Preprint` or `Status unverified`.

Add a paper to the shelf with a Markdown file in `src/content/favorites/`. Set its `title`, `authors`, `year`, `topic`, `arxiv` identifier and `status` (either `Favorite` or `Suggested`). The Markdown body appears beneath the expandable reading prompt. Set `draft: true` to hide an entry. Update `alphaxiv` in the profile Markdown to change the public profile link.

For original publication figures, put approved image files under `public/` and add a `figures` list to the paper’s Markdown frontmatter. Each entry takes `src` (relative to `public/`), `alt` and `caption`. The paper page links each figure to its full-size image.

Research and publication entries default to draft and only appear in the generated site when explicitly marked `draft: false`. Keep private material outside the repository.

The contact form opens a draft in the visitor’s email app by default. To enable direct submissions, configure a form-to-email service to deliver to your inbox and add its public HTTPS POST URL as `contactEndpoint` in the profile Markdown. The form submits `name`, `email` and `message`. Use a service that displays its own confirmation or redirects to a confirmation page, and keep private API keys out of the site source.

## Deploy when approved

1. Review the content and replace any placeholders you want resolved before public launch.
2. Push the source to the intended GitHub repository. In **Settings → Pages**, choose **GitHub Actions** as the source.
3. In **Actions → Deploy to GitHub Pages**, choose **Run workflow**. The workflow runs only on manual dispatch and reads the origin and base path from GitHub Pages, so it supports both username sites and project sites under a repository subpath.

To simulate a project-site build locally, use `SITE_URL=https://example.github.io BASE_PATH=/research-site pnpm build`, then `BASE_PATH=/research-site pnpm preview --host 127.0.0.1` and open <http://127.0.0.1:4321/research-site/>.

## Sources

- [IRI overview and affiliation](https://www.iri.upc.edu/overview)
- [IRI doctoral research listing](https://www.iri.upc.edu/thesis/show/216)
- [IRI staff directory](https://www.iri.upc.edu/staff)
- [MAVer-KG proceedings paper](https://link.springer.com/chapter/10.1007/978-3-032-13562-9_31)

## Sync favorite papers from alphaXiv

Save papers under **PhD website** in your alphaXiv library. Its subfolders become topic filters. A paper saved in several subfolders appears once and matches each topic. Public arXiv papers show an expandable abstract and links to alphaXiv and arXiv.

1. In alphaXiv, create an API key in **Settings → MCP/API**. See the [alphaXiv MCP documentation](https://www.alphaxiv.org/docs/mcp).
2. In your GitHub repository, add it as an Actions repository secret named `ALPHAXIV_API_KEY` under **Settings → Secrets and variables → Actions**.
3. Run **Deploy to GitHub Pages** once from the Actions tab. The workflow also runs daily from the default branch. For a local refresh, supply `ALPHAXIV_API_KEY` in your environment and run `python3 scripts/sync-alphaxiv.py` before building.

The sync reads only the designated folder tree for publication and includes only public arXiv records. Empty snapshots display the local suggested readings. If a folder exceeds alphaXiv's 50-paper response limit, split it into smaller subfolders. A failed sync stops the deployment so the last successful site stays live.
