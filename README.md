# OpenTools

**100 free browser tools. No accounts. No file uploads.**

[![Browser tests](https://github.com/Shaxriyor226/opentools/actions/workflows/test.yml/badge.svg)](https://github.com/Shaxriyor226/opentools/actions/workflows/test.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

**[Launch OpenTools](https://shaxriyor226.github.io/opentools/)** | [Report an issue](https://github.com/Shaxriyor226/opentools/issues/new)

OpenTools is a lightweight, open-source collection of everyday utilities that runs directly in your browser. The application does not require an account or upload your files to a processing server. No analytics scripts are included.

## What can you do?

- PDF: merge, extract pages, count pages and rewrite documents.
- Images: convert formats, resize and adjust JPEG quality.
- Developer tools: JSON, Base64, URL encoding, hashes and UUIDs.
- Text: count words, sort lines, change case and remove duplicates.
- Everyday utilities: percentages, discounts, unit conversion and QR codes.

## Why OpenTools?

- 100 tools in a single lightweight website.
- English, Uzbek, Russian, Spanish, French, German, Portuguese, Turkish, Arabic and Chinese interfaces.
- Mobile-friendly design, dark mode, favorites and offline PWA support after first load.
- MIT-licensed source code.

## Development

Use Node.js 24 and run:

```sh
npm ci
npm test
npx playwright install firefox webkit
npm run test:cross
```

Serve the website over HTTPS or localhost for full browser API and offline support. The GitHub Actions workflow runs automated smoke tests and dependency auditing. These checks are not an independent security audit. Some browser-native messages, dynamic output text and choice labels may remain untranslated.

## Contribute

Bug reports, translation corrections, accessibility feedback and new tool proposals are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE). Third-party notices are in `vendor/`.
