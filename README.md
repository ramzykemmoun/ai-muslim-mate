# AI Muslim Mate 🕌

An intelligent Islamic companion application powered by AI agents. Get instant access to Islamic knowledge including Quranic verses, theological rulings (Fatwas), scholarly interpretations (Tafseer), and prayer times—all through conversational AI.

## Features

### Quran Agent

Search and retrieve Quranic verses with support for:

- Multiple language translations (English, French, Arabic, Turkish, etc.)
- Different Quran editions
- Search by Surah (chapter), Juz (section), or Ayah (verse)
- Full Quran retrieval in any supported edition

### Fatwas Agent

Access Islamic legal rulings and guidance on:

- Halal/Haram questions
- Religious practices and permissions
- Scholarly Islamic opinions
- Real-world applications of Islamic law

### Tafseer Agent

Get scholarly interpretations and explanations of:

- Quranic verses with deep theological context
- Historical background and meanings
- Expert Islamic exegesis
- Spiritual and practical insights

### Prayer Times Agent

Find accurate prayer times for your location:

- Daily prayer schedules (Fajr, Dhuhr, Asr, Maghrib, Isha)
- Location-based calculations
- Today, tomorrow, or any specific date
- Precision timing for Muslim communities anywhere

### Route Agent

Smart request routing that:

- Understands user queries in natural language
- Routes requests to the appropriate specialized agent
- Ensures you get the right Islamic guidance for your question

## Tech Stack

- **Framework**: [Mastra](https://mastra.ai/) - Modern AI agent framework
- **Language**: TypeScript
- **LLM**: Groq (llama-3.3-70b, llama-4-scout-17b)
- **Data Processing**: Web scraping, JSON parsing, date utilities
- **Observability**: Logging and observability tracking
- **Storage**: Memory system for conversation context

## Getting Started

### Prerequisites

- Node.js >= 22.13.0
- npm or yarn

### Installation

```bash
npm install
```

### Development

Start the Mastra Studio development server:

```bash
npm run dev
```

Open [http://localhost:4111](http://localhost:4111) in your browser to access the Mastra Studio dashboard. You can:

- Test agents in real-time
- View agent responses and tool usage
- Access the REST API
- Monitor observability data

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm run start
```

## Project Structure

```
src/
├── mastra/                 # Core Mastra configuration
│   ├── agents/            # AI agents (Quran, Fatwas, Tafseer, Prayer Times, Route)
│   ├── tools/             # Tools used by agents
│   ├── utils/             # Logging, memory, observability utilities
│   └── index.ts           # Mastra initialization
├── modules/               # Domain-specific modules
│   ├── quran/            # Quran service and interfaces
│   ├── fatwas/           # Fatwas service and interfaces
│   ├── tafseer/          # Tafseer service and interfaces
│   ├── prayer-times/     # Prayer times calculation service
│   ├── adkars/           # Islamic remembrances (Adhkar)
│   ├── hadith/           # Hadith module
│   └── islamic-events/   # Islamic events and dates
└── common/                # Shared utilities
    ├── date.utils.ts     # Date handling
    └── web-scrapping.utils.ts  # Web scraping utilities
```

## Agents Reference

| Agent              | ID                   | Purpose                          |
| ------------------ | -------------------- | -------------------------------- |
| Route Agent        | `route-agent`        | Smart request router             |
| Quran Agent        | `quran-agent`        | Quranic verse retrieval          |
| Fatwas Agent       | `fatwas-agent`       | Islamic legal rulings            |
| Tafseer Agent      | `tafseer-agent`      | Quranic scholarly interpretation |
| Prayer Times Agent | `prayer-times-agent` | Prayer schedule calculation      |

## Configuration

Environment variables (see `.env.example`):

- Groq API key for LLM access
- Database configuration for message persistence
- Logging level and observability settings

## Development

### Running Tests

```bash
npm run test
```

### Build Process

The build system:

- Compiles TypeScript to JavaScript
- Bundles agent configurations
- Prepares public assets for serving
- Creates production-ready output

## Learn More

- [Mastra Documentation](https://mastra.ai/docs/)
- [Mastra Course](https://mastra.ai/course)
- [Mastra Discord Community](https://discord.gg/BTYqqHKUrf)

## Deployment

Deploy on [Mastra Cloud](https://cloud.mastra.ai/) for:

- Serverless agent hosting
- Atomic deployments
- Performance monitoring
- Built-in evals and tracing

See [deployment guide](https://mastra.ai/docs/deployment/overview) for instructions.

## Contributing

We welcome contributions! Please feel free to submit a Pull Request.

## License

ISC

---

**Made with heart for the Muslim community**
