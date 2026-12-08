# ohyusu

Personal website and technical writing: [ohyusu.github.io](https://ohyusu.github.io/).

Built with Astro, TypeScript, Markdown, and GitHub Pages. This public repository
is the single source of truth. GitHub Actions builds and checks the website,
then deploys only the generated static output from the main branch.

## Local development

Use the Node.js version in .node-version and pnpm version in package.json.

    pnpm install --frozen-lockfile
    pnpm dev

Before opening a pull request or publishing:

    pnpm exec playwright install chromium
    pnpm check
    pnpm build
    pnpm verify
    pnpm test

## Content

- src/content/posts: technical articles
- src/content/notes: short technical notes
- src/data/projects.ts: project metadata and links

Project lifecycle and source visibility are separate. Keep public links canonical and
use the repository Releases page instead of hard-coding a current version. Only
mark a project public after verifying anonymous access. Preview links describe
preview capabilities, not a production-ready release. Private projects must
not expose repository or download links.

The site generates its feed and sitemap from published content. The draft flag
excludes a document from generated pages and RSS, but **does not keep its
Markdown source private in this public repository**. Keep unpublished or
sensitive material outside this repository. Do not commit credentials, internal
work documents, or personal information.

## License

Website software is available under the [MIT license](LICENSE).
Writing and personal branding are separately protected; see
[Content and identity](CONTENT-LICENSE.md).
