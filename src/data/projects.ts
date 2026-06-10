export interface CaseStudy {
  problem: string;
  solution: string;
  architecture?: string;
  modules?: string[];
  features: string[];
  learnings: string;
  next?: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  tag: string;
  status: "live" | "in-development";
  title: string;
  description: string;
  metrics?: ProjectMetric[];
  tech: string[];
  liveUrl?: string;
  githubUrl: string;
  plannedFeatures?: string[];
  caseStudy?: CaseStudy;
}

const projects: Project[] = [
  {
    id: "finpulse",
    tag: "NLP · Finance",
    status: "live",
    title: "FinPulse — Sentiment Tracker",
    description:
      "Real-time financial news sentiment analyser for US and Indian stocks. Aggregates 500+ sources, scores each headline with VADER NLP, and overlays sentiment against live price data.",
    metrics: [
      { label: "News Sources", value: "500+" },
      { label: "NLP Accuracy", value: "84%" },
      { label: "Markets", value: "US + India" },
      { label: "Inference", value: "Instant" },
    ],
    tech: [
      "Python",
      "VADER NLP",
      "NewsAPI",
      "yfinance",
      "Streamlit",
      "Pandas",
      "Plotly",
    ],
    liveUrl: "https://finpulse-hgiytzn8zpmpnym5dtwrrk.streamlit.app/",
    githubUrl: "https://github.com/adityatrip26/Finpulse",
    caseStudy: {
      problem:
        "Financial markets move on information, but manually tracking sentiment across 500+ news sources for any given stock is impossible at scale. Investors need a tool that aggregates, scores, and surfaces signals instantly.",
      solution:
        "Built a three-layer pipeline: NewsAPI ingestion → VADER NLP scoring → Streamlit visualisation. Each headline receives a compound sentiment score from -1.0 to +1.0, aggregated daily and plotted against real price data to surface correlations.",
      architecture:
        "NewsAPI → sentiment.py (VADER scoring) → utils.py (daily aggregation) → price_data.py (yfinance OHLCV) → app.py (Streamlit dashboard)",
      features: [
        "Overall signal: BULLISH / BEARISH / NEUTRAL with average score",
        "Daily sentiment trend bar chart (Plotly)",
        "Sentiment vs Price overlay on dual-axis chart",
        "Market Reaction Correlation table (sentiment → next-day return)",
        "Full Indian market support: NSE (.NS) and BSE (.BO) tickers",
        "Per-headline scores with source and timestamp",
        "CSV export of all scored headlines",
      ],
      learnings:
        "Discovered that VADER outperforms heavier transformer models on short financial headlines due to its built-in financial lexicon. Built a custom ticker resolution map to handle NSE symbols correctly across both NewsAPI (needs company name) and yfinance (needs .NS suffix) — a real-world data engineering problem.",
      next: "Upgrading NLP layer to FinBERT for higher accuracy. Adding multi-ticker watchlist dashboard, SQLite signal history storage, and Telegram alerts on signal flip.",
    },
  },
  {
    id: "business360",
    tag: "Business Intelligence",
    status: "live",
    title: "Business 360 Insights",
    description:
      "End-to-end Power BI dashboard for a hardware company — unifying Finance, Sales, Marketing, Supply Chain, and Executive KPIs into one interactive platform, replacing 50+ static Excel reports.",
    metrics: [
      { label: "Dashboard Views", value: "5" },
      { label: "KPIs Tracked", value: "20+" },
      { label: "Data Sources", value: "MySQL + Excel" },
      { label: "Reports Replaced", value: "50+" },
    ],
    tech: ["Power BI", "DAX", "MySQL", "Power Query", "Excel"],
    liveUrl:
      "https://app.powerbi.com/view?r=eyJrIjoiMWM1ZDJhY2UtYjA5Yy00NGI1LWEwYjctMWZlNzUxYWFjNGJlIiwidCI6ImM2ZTU0OWIzLTVmNDUtNDAzMi1hYWU5LWQ0MjQ0ZGM1YjJjNCJ9",
    githubUrl:
      "https://github.com/adityatrip26/business-insights-360-veloxis",
    caseStudy: {
      problem:
        "AtliQ Hardware's leadership relied on 50+ disconnected Excel reports with no unified visibility across departments. Decision-making was slow, error-prone, and based on stale data.",
      solution:
        "Designed a 5-view Power BI dashboard connecting MySQL databases with Excel flat files via Power Query. Built custom DAX measures for dynamic P&L, rolling averages, and YoY comparisons. Created drill-through pages for granular analysis.",
      modules: [
        "Finance View — P&L with YoY",
        "Sales View — Customer & product matrix",
        "Marketing View — Campaign ROI",
        "Supply Chain View — Forecast accuracy",
        "Executive View — KPI summary",
      ],
      features: [
        "Dynamic P&L statement with YoY and budget variance",
        "Customer-level and product-level profitability analysis",
        "Forecast accuracy vs actual supply chain metrics",
        "Market share trend and competitor benchmarking",
        "Executive KPI scorecard with drill-through navigation",
      ],
      learnings:
        "Learned that DAX context transition is the most powerful and most misunderstood feature in Power BI. Building the correct CALCULATE measures for rolling 12-month metrics required deep understanding of filter context vs row context.",
    },
  },
  {
    id: "market-regimes",
    tag: "Quant Finance",
    status: "live",
    title: "Stock Market Regimes Dashboard | 2000–2026",
    description:
      "End-to-end quant finance project classifying 26 years of US equity history into 5 market regimes — Bull, Bear, Crisis, Sideways, and High-Volatility. Python pipelines processed 245,021 daily observations across 39 stocks and 4 indices; results loaded into a 7-sheet interactive Excel dashboard with a per-stock analyzer, crisis heatmap, and macroeconomic overlay.",
    metrics: [
      { label: "Daily Observations", value: "245K+" },
      { label: "Equities + Indices", value: "43" },
      { label: "Market Regimes", value: "5" },
      { label: "Years of History", value: "26" },
    ],
    tech: [
      "Python",
      "Pandas",
      "yfinance",
      "Excel",
      "Pivot Tables",
      "Dynamic Charts",
      "Conditional Formatting",
    ],
    liveUrl:
      "https://1drv.ms/x/c/824a51f6af2a3632/IQBISVYmVzs1QabLO-UwvEDSAUtx8aZTOKGm8w6sa9tqgsc?e=QwA5No",
    githubUrl: "https://github.com/adityatrip26/stock-market-regimes-dashboard",
    caseStudy: {
      problem:
        "Market participants talk about 'bull markets' and 'bear markets' loosely — but there's no standard, data-driven framework that classifies individual trading days into distinct regimes and reveals how each stock actually behaves within them. Without this classification, comparing AMD's 2008 performance to its 2013 performance is meaningless noise: you're comparing a crisis year to a bull year without labeling either.",
      solution:
        "Built a 5-script Python pipeline using pandas and yfinance to classify 245,021 daily trading sessions across 43 securities into 5 market regimes using three signals: daily return momentum, rolling 21-day volatility, and VIX fear index levels. Aggregated regime exposure into 5 CSV outputs, then loaded into a 7-sheet Excel dashboard with dynamic charts, a dropdown stock analyzer, and a 39×26 conditional formatting crisis heatmap.",
      modules: [
        "HOME — 6 dynamic KPI scorecards: 103,766 Bull Days | 29,632 Crisis Days | 2009 Worst Crisis Year | 2013 Best Bull Year | AMD Most Crisis-Sensitive",
        "REGIME_TIMELINE — 26-year stacked bar chart with GFC (2008), COVID (2020), and Rate Shock (2022) event annotations",
        "STOCK_ANALYZER — Dropdown donut chart for any stock's regime breakdown (e.g. AMD: 41% Bull | 10% Crisis | 27% Bear)",
        "MACRO_MONITOR — Fed Rate, VIX, CPI & Unemployment line charts overlaid with regime-defining macro events",
        "CRISIS_HEATMAP — 39×26 conditional formatting matrix isolating worst crisis stocks per year across the full dataset",
        "METHODOLOGY — Full regime classification logic: Bull (vol 0.23, VIX avg 17) through Crisis (vol 0.54, VIX avg 25)",
        "PORTFOLIO_PERFORMANCE — Diverging bar chart of best vs worst average daily return per regime across all 39 stocks",
      ],
      features: [
        "Every major regime shift across 26 years was preceded by Fed rate changes + VIX elevation — a consistent leading indicator pattern confirmed in the Macro Monitor",
        "AMD showed the widest regime sensitivity of any stock: +1.01%/day average in Bull markets vs -0.77%/day in Bear — 1.78% spread between best and worst regime",
        "XOM acted as a true crisis hedge: +0.44%/day average return during Crisis regimes, positive while 38 of 39 equities posted losses",
        "JNJ demonstrated classic defensive stock characteristics — best performer in Bear regimes at -0.24%/day vs sector average of -0.77%",
        "2009 had the highest crisis classification; 2013 the highest bull classification — both confirmed by macro context: near-zero Fed rate + VIX normalization drove the 2013 bull run",
        "Crisis regime is a volatility phenomenon, not a return phenomenon — average daily return is near-zero because panic selloffs and violent relief rallies cancel each other out (vol 0.54 vs Bull's 0.23)",
      ],
      learnings:
        "The biggest insight I had to unlearn: 'crisis' does not mean 'negative returns.' I initially weighted the return signal heavily in crisis classification — but the data kept showing near-zero crisis averages that confused the model. The fix was treating VIX and volatility as primary signals and return as secondary. Crisis is chaos, not direction. The second thing I learned is that a Python → Excel pipeline is only as clean as your CSV contracts. Column naming, data types, and sort order in the output CSVs have to be intentional — because Pivot Tables and dynamic named ranges in Excel break silently when the source shape changes. I started treating each CSV as a typed API response, not a dump.",
    },
  },
];

export default projects;
