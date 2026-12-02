# VaniMukh

**VaniMukh** is an AI-assisted language translation workspace built with Next.js. It brings text input, speech recognition, document text import, and spoken output together in one simple interface.

> The project is under active development. Some interface actions and language options are not fully wired to the translation service yet.

## Features

- **Text translation:** Enter text and view the generated translation.
- **Language selection:** Choose from the languages currently shown in the interface: English, Spanish, French, German, and Chinese.
- **Speech input:** Dictate text using the browser's speech-recognition support.
- **Text-to-speech:** Listen to source and translated text with the browser Speech Synthesis API.
- **File import:** Load text from a local file. The current parser is intended for RTF input.
- **Link import:** Paste a URL and attempt to read its page response.
- **Copy and favorites:** Copy translated text and save or remove a favorite translation in browser local storage.

## Tech stack

- [Next.js 14](https://nextjs.org/) with the App Router
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/) and JavaScript
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Tabler Icons](https://tabler.io/icons)
- [Hugging Face Inference API](https://huggingface.co/inference-api)
- Browser Web Speech APIs

## Getting started

### Prerequisites

- Node.js 18 or later
- npm (or another compatible package manager)
- A Hugging Face access token if you want to test the current translation integration

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/zastixx/VaniMukh.git
   cd VaniMukh
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Configure the translation integration.

   The current client-side translation hook reads `NEXT_PUBLIC_API_KEY` and sends requests to the Hugging Face Inference API. **This is not a secure way to store an API token:** variables prefixed with `NEXT_PUBLIC_` can be exposed in browser bundles. Do not use a valuable or private token with this implementation. Before deploying or using a private token, move the API request to a server-side Next.js route and read the token from a server-only environment variable such as `HUGGINGFACE_API_TOKEN`.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server |
| `npm run lint` | Run the configured Next.js lint command |

## Project structure

```text
src/
├── app/
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout and page metadata
│   └── page.tsx          # Main VaniMukh interface
├── components/
│   ├── Buttons/          # Reusable action buttons
│   ├── Inputs/           # Text, file, link, and language inputs
│   ├── SpeechRecognition/
│   │   └── ...           # Speech-to-text interface
│   ├── SvgDecorations.tsx
│   └── categoryLinks.tsx
├── hooks/
│   └── useTranslate.jsx # Translation request hook
└── utils/
    └── rtfToText.js      # RTF-to-text utility
```

## Current implementation notes

A few details are important when evaluating the current state of the project:

- The translation hook currently calls the `Helsinki-NLP/opus-mt-en-ROMANCE` Hugging Face model.
- Although the interface displays multiple target languages, the selected language is not currently used to choose a model or configure the translation request. The working translation direction is therefore limited by the configured model.
- Speech recognition depends on browser support and microphone permission. Availability and language accuracy vary by browser and device.
- Link import uses a browser-side fetch. Many websites block cross-origin requests, so some URLs will not import successfully.
- The file import utility is designed around RTF parsing; selecting other file types may not produce useful results.
- Like/dislike feedback handlers are currently placeholders.
- Favorites are stored locally in the current browser and are not synchronized across devices.

## Roadmap

- [ ] Move Hugging Face requests to a server-side API route and secure the access token.
- [ ] Connect each target-language option to a compatible translation model.
- [ ] Add clear loading, empty, and error states for translation.
- [ ] Restrict file selection to supported formats and improve document parsing.
- [ ] Add a reliable server-side URL extraction flow for link import.
- [ ] Implement or remove the feedback actions.
- [ ] Support multiple saved favorites and optional export.
- [ ] Add automated tests and document browser compatibility.

## Contributing

Issues and pull requests are welcome. For significant changes, open an issue first to discuss the proposed improvement.

## Author

**Tarun Kumar Uttam**

- GitHub: [@zastixx](https://github.com/zastixx)

---

Built with Next.js and the Web Speech APIs.
