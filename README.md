# TruthLens — AI Fake News Detection System

An open-source, locally hosted AI media intelligence platform that extracts factual claims, cross-references global news databases (**GDELT** & **The Guardian**), detects emotional manipulation and logical fallacies, and calculates a **0–100 credibility score**.

---

## Team Members
- **Hadia Javed** (242201017) — [@hadia31](https://github.com/hadia31)
- **Eman Habib** (242201039) — [@emanmemon](https://github.com)
- **Amna Noor** (242201028) — [@amna20-dev](https://github.com)

---

## Key Features
- **Local AI Claim Extraction:** Uses **Ollama (llama3.2:1b)** running 100% locally on your machine to isolate checkable factual claims with zero cloud cost or data leakage.
- **Real-Time Global Cross-Referencing:** Verifies extracted claims against **GDELT Project** and **The Guardian Open API** for multi-source corroboration.
- **Composite Credibility Score (0–100):** Weighs claim verification rate, source reliability, bias signals, emotional tone, and logical soundness.
- **Sentence-Level Heatmap & Bias Analysis:** Uses **spaCy NLP**, **NLTK**, and **TextBlob** to flag 12 types of logical fallacies, emotional framing, and ideological lean.
- **URL & Raw Text Support:** Analyze live news articles via URL scraping or paste raw text directly.
- **Exportable Credibility Reports:** Generate clean, shareable credibility reports without requiring user accounts or logins.

---

## 7-Module Verification Pipeline
1. **Input & Web Scraper:** Fetches clean article text from URLs or accepts direct text input.
2. **Claim Extractor:** Local LLM isolates verifiable factual statements.
3. **Cross-Reference Engine:** Queries GDELT and The Guardian APIs for supporting or contradicting coverage.
4. **Source Credibility Scorer:** Evaluates domain reputation and source diversity.
5. **Bias & Emotion Analyzer:** Measures subjectivity, polarity, and sensational language.
6. **Logical Fallacy Detector:** Identifies rhetorical fallacies across sentences.
7. **Composite Score & Report Builder:** Aggregates weighted metrics into a 0–100 score and visual breakdown.

---

## Tech Stack
- **Frontend:** React 18, Vite, Tailwind CSS, Framer Motion, Recharts, Lucide Icons, Axios
- **Backend:** Python, Flask, Flask-CORS, BeautifulSoup4, Requests
- **AI & NLP:** Ollama (llama3.2:1b), spaCy, TextBlob, NLTK
- **External APIs:** GDELT Doc API, The Guardian Open Platform

---

## Project Structure
```text
TruthLens-AI-Fake-News-Detector/
├── backend/
│   ├── app.py                  # Flask REST API entry point
│   ├── analysis_pipeline.py    # 7-module credibility orchestrator
│   ├── claim_extractor.py      # Local Ollama claim extraction
│   ├── ollama_client.py        # Ollama LLM API wrapper
│   ├── source_credibility.py   # Domain & source verification
│   ├── scraper.py              # News URL article extractor
│   ├── config.py               # Model & pipeline configuration
│   └── requirements.txt        # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── pages/              # Home (User Journey), Analyze, About
│   │   ├── components/         # ArticleInput, ScanAnimation, Charts
│   │   └── styles/             # Tailwind CSS & custom dark theme
│   └── package.json            # Node dependencies
├── start.bat                   # Windows one-click startup script
└── README.md                   # Project documentation
```

---

## How to Run Locally

### 1. Start Local AI (Ollama)
```bash
ollama run llama3.2:1b
```

### 2. Run Backend (Port 5000)
```bash
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

### 3. Run Frontend (Port 3000)
```bash
cd frontend
npm install
npm run dev
```
Open **http://localhost:3000** in your browser to start analyzing articles.
