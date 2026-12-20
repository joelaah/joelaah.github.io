# Joel Lalruatkima — Full-Stack & AI Systems Engineering Portfolio

[![Live Site](https://img.shields.io/badge/Live_Portfolio-joelaah.github.io-38bdf8?style=flat-square&logo=github)](https://joelaah.github.io/)
[![Status](https://img.shields.io/badge/Status-Available_for_Roles-10b981?style=flat-square)](https://joelaah.github.io/)
[![Design](https://img.shields.io/badge/Theme-Dark_Obsidian_Glass-818cf8?style=flat-square)](https://joelaah.github.io/)
[![License](https://img.shields.io/badge/License-MIT-64748b?style=flat-square)](LICENSE)

> Production engineering portfolio of **Joel Lalruatkima** — Full-Stack & AI Systems Engineer. Designed with a clean, executive Obsidian glass aesthetic, responsive mobile drawer navigation, interactive 3D Three.js orbital visualizations, and an in-browser developer CLI terminal.

---

## 🌐 Quick Access & Live Deployments

| System | Description | Live Demo | Repository |
| :--- | :--- | :---: | :---: |
| **🛡️ ComplianceShield & PatchGate** | Polyglot SAST + 8-node Corrective Policy RAG + 10-node cyclic LangGraph remediation agent with Deterministic Wall, `--network=none` sandbox & 12 MCP tools. | [Launch App ↗](https://joelaah.github.io/compliance-checker/) | [GitHub ↗](https://github.com/joelaah/compliance-checker) |
| **⚡ PulseFit AI** | Two-stage RAG fitness copilot decoupling deterministic Python sports math from Qdrant HNSW + Cohere `rerank-v3.5` retrieval (`677/677` Dart + `108/108` RAG tests). | [Launch App ↗](https://joelaah.github.io/fitness_app/) | [GitHub ↗](https://github.com/joelaah/fitness_app) |
| **🎯 JOB SeArCh** | Autonomous AI job matching engine with Groq / Gemini Flash, 768-d `pgvector` (`match_jobs_for_user`), ATS scrapers & RAM vault (`36/36` Dart + `28/28` backend). | [Launch App ↗](https://joelaah.github.io/Job-Searcher/) | [GitHub ↗](https://github.com/joelaah/Job-Searcher) |
| **📖 Grace & Growth** | Offline-first Flutter scripture companion with `helloao.org` caching, Knuth daily curation, mood discovery & optional Supabase sync (`342/342` Flutter tests). | [Launch App ↗](https://joelaah.github.io/grace-and-growth/) | [GitHub ↗](https://github.com/joelaah/grace-and-growth) |
| **🕹️ Systems Engineering Lab** | Interactive architecture laboratory with 104 distributed systems Q&As and illustrative UI simulators. | [Launch Lab ↗](https://joelaah.github.io/interactive_learning_hub.html) | — |
| **📄 Interactive Resume** | Clean, printable single-page resume with direct verified project links. | [View Resume ↗](https://joelaah.github.io/resume.html) | — |

---

## 🚀 Flagship Engineering Showcases

### 1. 🛡️ ComplianceShield & PatchGate — Polyglot SAST & Bounded Remediation Agent
- **Auditing + Corrective Policy RAG (`cortex_rag`)**: Evaluates repositories across 7 policy packs (**SOC 2**, **HIPAA**, **GDPR**, **COPPA**, **DPDP**, **PCI-DSS**, **CCPA**), a **195-nation** launch-readiness matrix (`195/195` verified), 14-language / 23-rule regex & AST Stage 1 scanning, and an 8-node Corrective RAG pipeline backed by LanceDB + Supabase `pgvector` RRF (`k=60`).
- **PatchGate 10-Node Cyclic Remediation (`patchgate`)**: Operates in ephemeral git worktrees behind a **Deterministic Wall** (canonical path-jail, test-tampering block, `<= 3` files / `<= 120` LOC blast radius, `ast.parse()`, secret denylist, SAST re-scan) and a `--network=none` sandbox runner before halting at a cryptographic HMAC-SHA256 `interrupt()` HITL PR gate.
- **Typed MCP Tooling & Verification**: Exposes **12 total MCP tools** (`6` ComplianceShield + `6` Pydantic-typed PatchGate tools) and passes **118/118** offline Python pytest tests, **1/1** Flutter dashboard test, and the React/Vite showcase build.

### 2. ⚡ PulseFit AI — Two-Stage RAG Fitness Copilot
- **Deterministic Math Engine**: Decouples tonnage, sets/reps, 6 muscle groups, Shannon volume balance, BMR/TDEE, and 1RM calculations into pure Python (`fitness_math.py`) before constructing `gemini-2.5-flash` (`temperature=0.2`) prompts.
- **Two-Stage Vector Retrieval**: Qdrant Cloud Cosine HNSW indexing across 768-dimensional `gemini-embedding-2` vectors (`RETRIEVAL_TOP_K=25`) combined with **Cohere `rerank-v3.5`** (`RERANK_TOP_N=3`).
- **Local-First Resilience**: Flutter client (`Provider` + `flutter_bloc`) with `SharedPreferences` (`localStorage` on web) persistence and Supabase PostgreSQL sync (`11` tables, `39` RLS policies; **677/677** Dart tests across 59 files, **108/108** RAG unit tests, **199 passed (1 skipped)** Python CI tests).

### 3. 🎯 JOB SeArCh — Autonomous Career Matching Engine
- **Shared Latent Space**: Projects candidate profiles and live job descriptions into a 768-dimensional latent vector space using Supabase `pgvector` HNSW cosine indexing (`match_jobs_for_user` RPC).
- **Dual-Stage AI Inference**: `fastembed` / Gemini embeddings paired with Groq (`qwen/qwen3.8-27b`) and Gemini Flash for contextual alignment and custom outreach pitch generation.
- **Headless ATS Scraper & RAM Vault**: Scrapling + Playwright scraping for Ashby, Greenhouse, and Lever with SSRF validation (`is_safe_url`) and a client-side RAM-only credential vault (`LocalCredential`; **36/36** Dart + **28/28** backend server tests passing).

### 4. 📖 Grace & Growth — Offline-First Scripture Companion
- **Deterministic Daily Curation & Mood Discovery**: Anchored on `HomeStageScreen` and `StagePalette`, combining Knuth multiplicative-hashing daily rotation (`DailySelectionEngine`), mood-aware discovery (`MoodMatchingEngine`), and `MysteryBoxEngine`.
- **Full-Chapter Reader & Narration**: Fetches/caches full chapters over `bible.helloao.org` (`BibleApiService`), pairs offline verse tagging (`scripts/tag_whole_bible.py`), and includes cross-platform TTS playback (`TtsService`) with optional Supabase multi-device sync (**342/342** Flutter tests passing, zero analyzer issues).

---

## 🛠️ Portfolio Architecture & Tech Stack

- **Design System**: Deep Obsidian palette (`#070b14`), frosted glassmorphism (`backdrop-filter: blur(16px)`), and subtle cursor-tracking spotlight card illumination.
- **Responsive Engineering**:
  - Full mobile-first drawer navigation with touch-accessible hamburger controls and auto-closing links.
  - PC Edge & Chromium ultra-wide optimizations (`scrollbar-width: thin`, fluid `clamp()` typography, max-width containers).
  - Touch-scrollable architecture pipeline track and responsive benchmark tables.
- **Interactive Developer CLI**: In-browser terminal accessible via `>_ CLI` with built-in commands (`help`, `compliance`, `projects`, `arcade`, `skills`, `curl`, `metrics`, `contact`, `whoami`).
- **3D Pipeline Simulation**: Lightweight Three.js node constellation simulating RAG vector space and retrieval nodes with zero layout shift.

---

## 💻 Local Development

Run the portfolio locally using any standard static file server:

```bash
# Clone the repository
git clone https://github.com/joelaah/joelaah.github.io.git
cd joelaah.github.io

# Using Python 3
python -m http.server 8000

# Or using Node.js
npx serve .
```

Open `http://localhost:8000` in Microsoft Edge, Chrome, Safari, or your preferred browser.

---

## 📬 Contact & Collaboration

- **Email**: [joelapachuau64@gmail.com](mailto:joelapachuau64@gmail.com)
- **GitHub**: [@joelaah](https://github.com/joelaah)
- **Location**: India (GMT+5:30) · Open to remote opportunities worldwide.

---

<div align="center">
  <sub>© 2026 Joel Lalruatkima · Built with precision, performance, and deterministic ground truth.</sub>
</div>
