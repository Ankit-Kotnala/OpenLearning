<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/openlearning-wordmark-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="public/openlearning-wordmark-light.svg" />
    <img src="public/openlearning-wordmark-light.svg" width="650" alt="OpenLearning" />
  </picture>
  <p><strong>Learn deeply. Help the next person.</strong></p>
  <p>A free, open-source technology library built one useful explanation at a time.</p>
  <p>
    <a href="https://github.com/Ankit-Kotnala/OpenLearning/stargazers"><img src="https://img.shields.io/github/stars/Ankit-Kotnala/OpenLearning?style=flat&label=Stars" alt="GitHub stars" /></a>
    <a href="https://github.com/Ankit-Kotnala/OpenLearning/graphs/contributors"><img src="https://img.shields.io/github/contributors/Ankit-Kotnala/OpenLearning?style=flat&label=Contributors" alt="GitHub contributors" /></a>
    <a href="https://openlearning.ankit-kotnala12.workers.dev"><img src="https://img.shields.io/badge/Live%20site-OpenLearning-31536A?style=flat" alt="Visit OpenLearning" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/github/license/Ankit-Kotnala/OpenLearning?style=flat&label=Code%20license" alt="MIT license" /></a>
    <a href="CONTENT_LICENSE.md"><img src="https://img.shields.io/badge/Content%20license-CC%20BY--SA%204.0-805AD5?style=flat" alt="Learning content license: CC BY-SA 4.0" /></a>
  </p>
  <p>
    <a href="https://github.com/Ankit-Kotnala/OpenLearning/issues">Suggest an improvement</a> ·
    <a href="CONTRIBUTING.md">How to contribute</a> ·
    <a href="https://github.com/Ankit-Kotnala/OpenLearning/graphs/contributors">Meet the contributors</a>
  </p>
</div>

## Built together

Every clearer explanation, corrected example, thoughtful review, and new lesson makes learning a little easier for someone else. Thank you for helping make OpenLearning more useful.

<div align="center">
  <a href="https://github.com/Ankit-Kotnala/OpenLearning/graphs/contributors">
    <img src="https://contrib.rocks/image?repo=Ankit-Kotnala/OpenLearning" alt="OpenLearning contributor avatars. Select to see everyone in GitHub's contributor history." />
  </a>
  <p><a href="https://github.com/Ankit-Kotnala/OpenLearning/graphs/contributors">See everyone who has contributed →</a></p>
</div>

GitHub’s contributor gallery reflects repository history. For lesson-by-lesson credit in the learning library, contributors can add their name and GitHub handle to the lesson they improve; see the [contribution guide](CONTRIBUTING.md).

## Explore OpenLearning

- Self-paced technology courses and focused lessons
- Practice questions, project briefs, and downloadable study guides
- Browser-saved learning progress, with optional account sync

Course coverage is growing. Pages identify preview content, and external resources retain their own terms.

## How it fits together

<div align="center">
  <img src="docs/assets/openlearning-architecture.gif" alt="OpenLearning architecture: lessons, curriculum, and resources feed a static Astro frontend. Learners use the site and save progress in their browser. An optional Node.js account API connects to MongoDB for cross-device progress sync." width="100%" />
  <p><a href="docs/assets/openlearning-architecture.png">View the non-animated diagram</a></p>
</div>

1. **Content to site:** Lessons, curriculum, questions, and study guides become part of the Astro learning library.
2. **Learn in your browser:** Explore the site and keep your progress locally, with no account required.
3. **Sync when you sign in:** The optional account API connects to MongoDB to save progress across devices.

## Run locally

Requires Node.js 22.22 or newer and npm.

```sh
npm install
npm run dev
```

Astro prints the local URL. Run `npm run check` for diagnostics or `npm run build` to build the static site.

Sign-in and cross-device progress sync need the optional API and its local environment settings. See [account setup](docs/account-setup.md) and [server/.env.example](server/.env.example).

## Contribute

You do not need to be an expert or write code to help. Point out an unclear sentence, report a mistake, suggest a topic, improve an example, or add a lesson.

- [Open an issue](https://github.com/Ankit-Kotnala/OpenLearning/issues) with a question or suggestion.
- [Read the contribution guide](CONTRIBUTING.md) for lesson edits, local setup, and pull requests.
- Add your name and GitHub handle to a lesson’s `contributors` array if you would like course credit.

## Project map

```text
src/content/lessons/  Original lesson content
src/data/             Course and learning-path definitions
content-library/      Curriculum, questions, resources, and study guides
server/               Optional account and progress API
```

The frontend uses Astro and TypeScript. The optional Node.js API stores account progress in MongoDB.

## Licenses

- Software and original code examples: [MIT](LICENSE)
- Original learning content: [CC BY-SA 4.0](CONTENT_LICENSE.md)

External resources keep their original licenses and terms.
