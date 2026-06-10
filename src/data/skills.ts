export interface SkillCategory {
  title: string;
  icon: string;
  color: string;
  items: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Data Analysis",
    icon: "BarChart2",
    color: "#00d4aa",
    items: ["Python", "Pandas", "NumPy", "SQL", "MySQL", "Excel (Advanced)"],
  },
  {
    title: "Visualisation",
    icon: "TrendingUp",
    color: "#f59e0b",
    items: ["Plotly", "Matplotlib", "Seaborn", "Power BI", "DAX", "Power Query"],
  },
  {
    title: "Finance & Markets",
    icon: "DollarSign",
    color: "#00d4aa",
    items: ["yfinance", "TA-Lib", "VADER NLP", "Technical Analysis", "Buffett Indicator"],
  },
  {
    title: "Machine Learning",
    icon: "Brain",
    color: "#a78bfa",
    items: ["scikit-learn", "statsmodels", "SciPy", "SQLAlchemy", "Streamlit"],
  },
  {
    title: "APIs & Pipelines",
    icon: "Zap",
    color: "#f59e0b",
    items: ["Requests", "NewsAPI", "REST APIs", "ETL Pipelines", "python-dotenv"],
  },
  {
    title: "Tools & Workflow",
    icon: "Wrench",
    color: "#00d4aa",
    items: ["Git", "GitHub", "VS Code", "Vercel", "Streamlit Cloud"],
  },
];

export default skillCategories;
