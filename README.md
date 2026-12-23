# Egyptian Banking Sector NPL Analytics Dashboard

Interactive RTL Arabic financial analytics dashboard visualizing five-year Non-Performing Loan (NPL) trends, borrower segment risk profiles, default root causes, and banking health indicators across the Egyptian banking sector (2020–2024).

- **Live Application:** [felobater-dawoud.github.io/NPL-PowerBI](https://felobater-dawoud.github.io/NPL-PowerBI/)
- **Repository:** [Felobater-Dawoud/NPL-PowerBI](https://github.com/Felobater-Dawoud/NPL-PowerBI)

### Technology Stack

| Layer | Technologies | Role |
| --- | --- | --- |
| Application Structure | HTML5 (`lang="ar" dir="rtl"`), CSS3 (`style.css`, ~56 KB), Google Fonts (`Cairo`) | RTL dashboard shell, glassmorphic KPI cards, light/dark color-scheme variables |
| Data Visualization | Chart.js (CDN), `AdvancedNPLDashboard` ES6 Class (`app.js`, ~52 KB) | Mixed bar-and-line loan/NPL charts, multi-series segment trend lines, portfolio distribution doughnut chart |
| Export & Utilities | `html2canvas` 1.4.1, `IntersectionObserver`, `localStorage` | On-demand visual card capture/sharing, lazy chart initialization, theme preference persistence |
| Hosting | GitHub Pages | Zero-build static web deployment |

---

## 1. Overview & Problem Solved

Evaluating credit risk across a national banking sector requires correlating macro credit expansion against non-performing loan ratios across distinct borrower segments (retail individuals, SMEs, and large corporates) over multi-year cycles.

`NPL-PowerBI` translates a five-year (2020–2024) Egyptian banking sector NPL dataset into a responsive, browser-native executive BI dashboard inspired by Power BI reporting layouts. Analysts and stakeholders can filter KPIs and charts by borrower tier, inspect macroeconomic default drivers, compare five-year trajectories, and export visual snapshots without requiring a Power BI license.

---

## 2. Application Preview

### Executive KPI Strip & Borrower Segment Selector

![NPL-PowerBI dashboard overview showing borrower category filters, four KPI cards (2.3% NPL ratio, 3.3T EGP total loans, 87.0 banking health score, 1.7 pp improvement), and the Power BI combined chart header](docs/screenshots/dashboard-overview.png)

- **Top-Level Credit Telemetry:** Displays the 2024 sector NPL ratio (`2.3%`, `-0.7 pp` YoY), total loan portfolio (`3.3 trillion EGP`), composite Banking Health Index (`87.0 / 100`), and five-year cumulative improvement (`1.7` percentage points from `4.0%` to `2.3%`).
- **Interactive Segment Filtering:** Toggling between `All`, `Individuals`, `SMEs`, and `Corporates` dynamically updates KPI cards and highlights the corresponding series across charts.

### Five-Year Multi-Segment NPL Trends & Portfolio Distribution

![NPL-PowerBI scrolled analytics view showing the 2020-2024 multi-segment NPL trend line chart across Individuals, SMEs, and Corporates alongside the loan distribution doughnut chart](docs/screenshots/npl-trends.png)

- **Segment Comparison (`#multiTrendChart` & `#distributionChart`):** Tracks five-year NPL reduction across Individuals (`4.2% -> 2.6%`), Large Corporates (`3.5% -> 2.7%`), and SMEs (`1.2% -> 0.8%`), paired with borrower portfolio share visualization.

---

## 3. Dataset Coverage & Technical Deep Dive

### Five-Year Sector Dataset (`app.js`)

| Metric | 2020 | 2021 | 2022 | 2023 | 2024 | 5-Year Change |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Total Loans (Billion EGP) | 2,500 | 2,700 | 2,900 | 3,100 | 3,300 | +800 B (+32.0%) |
| NPL Volume (Billion EGP) | 100 | 92 | 96 | 93 | 76 | -24 B (-24.0%) |
| Overall NPL Ratio (%) | 4.0% | 3.4% | 3.3% | 3.0% | 2.3% | -1.7 pp |
| Individuals NPL (%) | 4.2% | 3.6% | 3.5% | 3.2% | 2.6% | -1.6 pp |
| SMEs NPL (%) | 1.2% | 1.0% | 0.9% | 0.85% | 0.8% | -0.4 pp |
| Corporates NPL (%) | 3.5% | 3.2% | 3.1% | 3.0% | 2.7% | -0.8 pp |

### Default Root-Cause Breakdown

| Factor | Attributed Share |
| --- | ---: |
| Inflation | 35% |
| Unemployment | 25% |
| Liquidity Constraints | 20% |
| Interest Rate Pressure | 15% |
| Unexpected Emergencies | 5% |

### Engineering Highlights (`AdvancedNPLDashboard`)

- **Multi-Chart Architecture:** Renders three interactive Chart.js canvases (`#powerBIChart` dual-axis bar + NPL ratio line, `#multiTrendChart` multi-segment time series, and `#distributionChart` borrower share doughnut) plus animated default-reason progress bars and a populated five-year summary table.
- **Lazy Initialization & Loading Choreography:** Runs a four-stage SVG progress ring preloader (`showLoadingScreen`) and observes off-screen chart containers (`setupLazyLoading`) to animate charts cleanly as they enter view.
- **Snapshot Export & Theme Sync:** Integrates `html2canvas` for one-click section sharing and persists Light/Dark color schemes (`data-color-scheme`) via `localStorage` (`npl-dashboard-theme`) with automatic fallback to `prefers-color-scheme`.
- **Referenced Institutions:** Includes curated source attribution cards for the Central Bank of Egypt (CBE), IMF, World Bank, Egyptian Ministry of Finance, and Federation of Egyptian Banks.

---

## 4. Repository Structure

```text
NPL-PowerBI/
├── index.html                        # RTL Arabic BI dashboard layout, KPI grid & chart containers
├── style.css                         # Glassmorphic card theme, animations & dark mode tokens
├── app.js                            # AdvancedNPLDashboard class, 2020-2024 dataset & Chart.js logic
├── README.md                         # Project documentation
├── .gitignore                        # OS and editor exclusions
└── docs/
    └── screenshots/                  # 1440x900 live dashboard screenshots
        ├── dashboard-overview.png
        └── npl-trends.png
```

---

## 5. Local Setup & Usage

No build step or package manager is required (Chart.js, `html2canvas`, and Cairo fonts load via CDN).

```bash
git clone https://github.com/Felobater-Dawoud/NPL-PowerBI.git
cd NPL-PowerBI
```

Open `index.html` in a browser or serve locally:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.
