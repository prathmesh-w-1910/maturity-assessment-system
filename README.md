<div align="center">
  <img src="assets/logo.svg" alt="TechMaturity logo" width="96" />
  <h1>TechMaturity</h1>
  <p><strong>Technical Maturity Assessment Platform for Manufacturing Companies</strong></p>
  <p>Evaluate digital transformation readiness across 10 high-impact dimensions, benchmark against industry leaders, and surface actionable next steps through a polished assessment workflow.</p>

  <p>
    <img src="https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JavaScript-0f766e?style=for-the-badge" alt="Frontend badge" />
    <img src="https://img.shields.io/badge/Backend-Flask-eab308?style=for-the-badge" alt="Flask badge" />
    <img src="https://img.shields.io/badge/ML-scikit--learn-2563eb?style=for-the-badge" alt="scikit-learn badge" />
    <img src="https://img.shields.io/badge/Status-Academic%20Project-1f2937?style=for-the-badge" alt="Project status badge" />
  </p>
</div>

---

## Overview

TechMaturity is a web-based maturity assessment project designed for manufacturing organizations that want to measure how prepared they are for modern digital operations. The platform guides users through a structured evaluation, calculates an overall maturity score, and presents the result in a dashboard-style interface with charts, benchmarking visuals, and recommendation cues.

This repository combines:

- a responsive frontend built with HTML, CSS, and vanilla JavaScript
- a Flask backend for APIs and local data persistence
- a lightweight recommendation engine powered by `scikit-learn`

<p align="center">
  <img src="assets/hero-image.svg" alt="TechMaturity hero illustration" width="720" />
</p>

## Why This Repo Looks Strong On GitHub

- Clear product identity with logo, visuals, and named feature set
- Practical full-stack structure instead of a single-page static mockup
- Domain-specific use case focused on manufacturing transformation
- Analytics-oriented results experience with charts and KPI storytelling
- ML-backed recommendation layer that adds technical depth

## Core Features

| Feature | What it does |
| --- | --- |
| Multi-factor assessment | Evaluates organizations across 10 manufacturing technology dimensions |
| Company benchmarking | Highlights leading companies and maturity comparisons |
| Results dashboard | Displays score summaries, charts, radar view, KPIs, and sector heatmaps |
| Recommendation engine | Generates targeted improvement suggestions from assessment inputs |
| Report workflow | Includes PDF export flow for result sharing |
| Theme support | Offers light/dark mode toggle for a more polished UX |

## Assessment Dimensions

The platform evaluates technical maturity across these 10 areas:

1. Automation and Robotics Integration
2. Industry 4.0 and IoT Adoption
3. AI and Machine Learning Utilization
4. Big Data and Predictive Analytics
5. Cloud Computing and ERP Integration
6. Cybersecurity and Data Protection
7. Additive Manufacturing
8. Digital Twin and Simulation Technologies
9. Advanced Materials and Smart Manufacturing
10. Predictive Maintenance and Condition Monitoring

## Tech Stack

| Layer | Tools |
| --- | --- |
| Frontend | HTML5, CSS3, JavaScript, Chart.js, jsPDF |
| Backend | Python, Flask |
| ML / Data | NumPy, scikit-learn |
| Storage | Local JSON files in `data/` |

## Project Structure

```text
maturity assessment project/
|-- app.py
|-- index.html
|-- results.html
|-- requirements.txt
|-- package.json
|-- run.sh
|-- assets/
|   |-- logo.svg
|   |-- hero-image.svg
|   `-- companies/
|-- css/
|   |-- styles.css
|   `-- results.css
|-- js/
|   |-- main.js
|   `-- results.js
`-- data/
```

## How It Works

1. A user fills out the maturity assessment form and scores the organization from `0` to `5` across 10 dimensions.
2. The application calculates an overall maturity score.
3. The results experience visualizes strengths, gaps, and comparisons through charts and KPI cards.
4. The backend can store assessments locally as JSON and produce recommendation data for future extension.

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>
```

### 2. Create and activate a virtual environment

```bash
python -m venv .venv
```

Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

macOS / Linux:

```bash
source .venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the Flask server

```bash
python app.py
```

### 5. Open the app

Visit:

```text
http://127.0.0.1:5000/
```

## Available Routes

| Route | Purpose |
| --- | --- |
| `/` | Home page and maturity assessment form |
| `/results` | Results dashboard |
| `/api/companies` | Returns company leaderboard data |
| `/api/submit_assessment` | Accepts assessment submission |
| `/api/assessment/<assessment_id>` | Fetches a saved assessment |
| `/api/industry_data` | Returns industry benchmark data |

## Data Notes

- The project creates local JSON files inside `data/` when assessment data is stored.
- Some dashboard elements are presented as a polished demo experience and can be extended further for production-grade analytics.
- The recommendation layer supports future enhancement as more assessment data becomes available.

## Potential Improvements

- Connect the full frontend assessment flow directly to persisted backend results
- Add authentication for admin and assessor roles
- Replace mock benchmark data with real industry datasets
- Deploy the project on Render, Railway, or PythonAnywhere
- Add tests for API routes and score calculations

## Author

Built by Prathmesh as a mini project focused on manufacturing technology maturity assessment and digital transformation benchmarking.
