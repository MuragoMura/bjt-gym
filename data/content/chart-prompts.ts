// Chart prompts for BJT Part II–style data interpretation tasks.
// Each prompt includes a chart specification and Japanese comprehension
// questions whose correct answers can be derived from the data array.

export type ChartPrompt = {
  id: string;
  title: string;             // descriptive title in Japanese
  titleEn: string;           // English version
  description: string;       // Japanese description of the chart
  descriptionEn: string;     // English description
  scenario: string;          // English scenario explanation
  chartType: "bar" | "line" | "pie";
  xLabel?: string;
  yLabel?: string;
  unit?: string;
  data: { label: string; value: number }[];
  questions: {
    promptJa: string;
    promptEn: string;
    choices: string[];
    correctIndex: number;
    explanationEn: string;
  }[];
};

export const CHART_PROMPTS: ChartPrompt[] = [
  // ============================================================
  // 1. Quarterly sales bar chart
  // ============================================================
  {
    id: "chart-q-sales",
    title: "四半期別売上",
    titleEn: "Quarterly Sales",
    description: "ABC株式会社の今年度四半期別売上を示したグラフです。",
    descriptionEn: "Graph showing ABC Corp's quarterly sales for the current fiscal year.",
    scenario:
      "A bar chart presenting quarterly sales (in 万円) for the four fiscal quarters. " +
      "Q1 was a slow start, Q2 a small recovery, Q3 the highest peak driven by a campaign, and Q4 a slight cool-down.",
    chartType: "bar",
    xLabel: "四半期",
    yLabel: "売上",
    unit: "万円",
    data: [
      { label: "第1四半期", value: 3200 },
      { label: "第2四半期", value: 4100 },
      { label: "第3四半期", value: 5800 },
      { label: "第4四半期", value: 4700 },
    ],
    questions: [
      {
        promptJa: "売上が最も高かったのはどの四半期ですか。",
        promptEn: "Which quarter had the highest sales?",
        choices: ["第1四半期", "第2四半期", "第3四半期", "第4四半期"],
        correctIndex: 2,
        explanationEn: "Q3 sales were 5,800万円 — the highest of the four quarters (Q1: 3,200; Q2: 4,100; Q4: 4,700).",
      },
      {
        promptJa: "第1四半期と第3四半期では、売上の差はいくらですか。",
        promptEn: "What is the difference in sales between Q1 and Q3?",
        choices: ["1,500万円", "2,000万円", "2,600万円", "3,000万円"],
        correctIndex: 2,
        explanationEn: "5,800 − 3,200 = 2,600万円.",
      },
    ],
  },

  // ============================================================
  // 2. Monthly visitors line chart
  // ============================================================
  {
    id: "chart-monthly-visitors",
    title: "月別来場者数",
    titleEn: "Monthly Visitors",
    description: "ある観光施設の昨年一年間の月別来場者数の推移を示したグラフです。",
    descriptionEn: "Graph showing the monthly number of visitors to a tourist facility last year.",
    scenario:
      "A line chart with twelve data points (January through December). Visits peak in summer (August) and during the autumn leaf season, with a winter dip in February.",
    chartType: "line",
    xLabel: "月",
    yLabel: "来場者数",
    unit: "人",
    data: [
      { label: "1月", value: 12000 },
      { label: "2月", value: 9000 },
      { label: "3月", value: 14000 },
      { label: "4月", value: 18000 },
      { label: "5月", value: 22000 },
      { label: "6月", value: 19000 },
      { label: "7月", value: 25000 },
      { label: "8月", value: 31000 },
      { label: "9月", value: 24000 },
      { label: "10月", value: 27000 },
      { label: "11月", value: 21000 },
      { label: "12月", value: 15000 },
    ],
    questions: [
      {
        promptJa: "来場者数が最も多かった月はいつですか。",
        promptEn: "Which month had the highest number of visitors?",
        choices: ["7月", "8月", "10月", "11月"],
        correctIndex: 1,
        explanationEn: "August had 31,000 visitors — the maximum value in the series. October (27,000) was second highest.",
      },
      {
        promptJa: "来場者数が最も少なかった月はいつですか。",
        promptEn: "Which month had the lowest number of visitors?",
        choices: ["1月", "2月", "12月", "3月"],
        correctIndex: 1,
        explanationEn: "February had 9,000 visitors, the lowest in the chart (January had 12,000; December 15,000).",
      },
    ],
  },

  // ============================================================
  // 3. Department budget pie chart
  // ============================================================
  {
    id: "chart-dept-budget",
    title: "部署別予算配分",
    titleEn: "Departmental Budget Allocation",
    description: "今年度の部署別予算の配分割合を示した円グラフです。",
    descriptionEn: "Pie chart showing this fiscal year's budget distribution by department.",
    scenario:
      "Five departments share the company's budget. Sales gets the largest share for client acquisition, R&D the second-largest because of a new product line, and HR the smallest.",
    chartType: "pie",
    unit: "%",
    data: [
      { label: "営業", value: 35 },
      { label: "開発", value: 28 },
      { label: "総務", value: 15 },
      { label: "経理", value: 12 },
      { label: "人事", value: 10 },
    ],
    questions: [
      {
        promptJa: "最も予算配分が多い部署はどこですか。",
        promptEn: "Which department has the largest budget share?",
        choices: ["営業", "開発", "総務", "経理"],
        correctIndex: 0,
        explanationEn: "Sales (営業) holds 35%, the largest slice. Development (開発) is second at 28%.",
      },
      {
        promptJa: "営業部と開発部の予算配分を合わせると、全体の何%ですか。",
        promptEn: "Combined, what percentage of the total budget do Sales and Development hold?",
        choices: ["53%", "58%", "63%", "70%"],
        correctIndex: 2,
        explanationEn: "35% + 28% = 63%. Together, the two largest departments account for nearly two-thirds of the budget.",
      },
    ],
  },

  // ============================================================
  // 4. Yearly profit growth (5 years)
  // ============================================================
  {
    id: "chart-yearly-profit",
    title: "過去5年間の利益推移",
    titleEn: "Profit Trend Over the Past 5 Years",
    description: "当社の過去5年間の年間利益の推移を示したグラフです。",
    descriptionEn: "Line graph of the company's annual profit over the past five years.",
    scenario:
      "A line chart showing five fiscal years. Profit dipped during a market slump in the second year and has steadily climbed since, surpassing the original level by the most recent year.",
    chartType: "line",
    xLabel: "年度",
    yLabel: "利益",
    unit: "万円",
    data: [
      { label: "2020年度", value: 8500 },
      { label: "2021年度", value: 7200 },
      { label: "2022年度", value: 9100 },
      { label: "2023年度", value: 11000 },
      { label: "2024年度", value: 13500 },
    ],
    questions: [
      {
        promptJa: "利益が最も低かったのはどの年度ですか。",
        promptEn: "Which fiscal year had the lowest profit?",
        choices: ["2020年度", "2021年度", "2022年度", "2024年度"],
        correctIndex: 1,
        explanationEn: "2021 was the low point at 7,200万円. After that the trend climbed steadily to 13,500万円 by 2024.",
      },
      {
        promptJa: "2020年度から2024年度まで、利益はいくら増加しましたか。",
        promptEn: "How much did profit increase from 2020 to 2024?",
        choices: ["3,000万円", "4,000万円", "5,000万円", "6,000万円"],
        correctIndex: 2,
        explanationEn: "13,500 − 8,500 = 5,000万円 of growth over the five-year span.",
      },
    ],
  },

  // ============================================================
  // 5. Customer satisfaction by category
  // ============================================================
  {
    id: "chart-satisfaction",
    title: "項目別顧客満足度",
    titleEn: "Customer Satisfaction by Category",
    description: "アンケート調査による項目別顧客満足度を示したグラフです。",
    descriptionEn: "Bar chart of customer satisfaction scores by category from a survey.",
    scenario:
      "Customers rated five categories on a 100-point scale. Product quality is the strongest area; price the weakest. The score reveals where the business should invest next.",
    chartType: "bar",
    xLabel: "項目",
    yLabel: "満足度",
    unit: "点",
    data: [
      { label: "商品の品質", value: 85 },
      { label: "接客対応", value: 78 },
      { label: "店舗の清潔さ", value: 82 },
      { label: "品揃え", value: 70 },
      { label: "価格", value: 65 },
    ],
    questions: [
      {
        promptJa: "顧客満足度が最も高い項目は何ですか。",
        promptEn: "Which category has the highest customer satisfaction?",
        choices: ["商品の品質", "接客対応", "店舗の清潔さ", "価格"],
        correctIndex: 0,
        explanationEn: "Product quality scored 85 — the highest of the five categories. Cleanliness was second at 82.",
      },
      {
        promptJa: "改善が最も必要だと考えられる項目はどれですか。",
        promptEn: "Which category most clearly needs improvement?",
        choices: ["商品の品質", "接客対応", "品揃え", "価格"],
        correctIndex: 3,
        explanationEn: "Price scored 65 — the lowest in the survey, indicating it is the area customers are least satisfied with.",
      },
    ],
  },

  // ============================================================
  // 6. Product sales comparison (line, simplified)
  // ============================================================
  {
    id: "chart-product-sales",
    title: "主力商品Aの月別売上",
    titleEn: "Monthly Sales of Flagship Product A",
    description: "主力商品Aの今年上半期(1月〜6月)の月別売上を示したグラフです。",
    descriptionEn: "Line chart of monthly sales of flagship Product A for the first half of this year.",
    scenario:
      "Sales of the company's flagship product over six months. A spring marketing campaign in April caused a notable spike, and June reflects the start of summer demand.",
    chartType: "line",
    xLabel: "月",
    yLabel: "売上",
    unit: "万円",
    data: [
      { label: "1月", value: 1200 },
      { label: "2月", value: 1100 },
      { label: "3月", value: 1500 },
      { label: "4月", value: 2300 },
      { label: "5月", value: 2000 },
      { label: "6月", value: 2400 },
    ],
    questions: [
      {
        promptJa: "前月と比べて売上の伸びが最も大きかったのは何月ですか。",
        promptEn: "In which month did sales grow the most compared with the previous month?",
        choices: ["3月", "4月", "5月", "6月"],
        correctIndex: 1,
        explanationEn: "April: 2,300 − 1,500 = +800. Other month-over-month changes are smaller (3月: +400; 6月: +400). April's spike, driven by the campaign, is the largest.",
      },
      {
        promptJa: "上半期で売上が最も低かった月はいつですか。",
        promptEn: "Which month had the lowest sales in the first half?",
        choices: ["1月", "2月", "3月", "5月"],
        correctIndex: 1,
        explanationEn: "February at 1,100万円 was the lowest. January was 1,200, slightly higher.",
      },
    ],
  },

  // ============================================================
  // 7. Employee count by branch
  // ============================================================
  {
    id: "chart-branch-employees",
    title: "支店別従業員数",
    titleEn: "Employee Count by Branch",
    description: "全国5支店の従業員数を示した棒グラフです。",
    descriptionEn: "Bar chart of employee counts at the company's five nationwide branches.",
    scenario:
      "Five branches of varying sizes: Tokyo headquarters dwarfs the others; Osaka is solid second; smaller regional branches in Nagoya, Fukuoka, and Sapporo round out the network.",
    chartType: "bar",
    xLabel: "支店",
    yLabel: "従業員数",
    unit: "人",
    data: [
      { label: "東京本社", value: 450 },
      { label: "大阪支店", value: 280 },
      { label: "名古屋支店", value: 180 },
      { label: "福岡支店", value: 120 },
      { label: "札幌支店", value: 90 },
    ],
    questions: [
      {
        promptJa: "従業員数が最も少ない支店はどこですか。",
        promptEn: "Which branch has the fewest employees?",
        choices: ["名古屋支店", "福岡支店", "札幌支店", "大阪支店"],
        correctIndex: 2,
        explanationEn: "Sapporo has 90 employees — the smallest of the five. Fukuoka is next-smallest at 120.",
      },
      {
        promptJa: "全支店の従業員数の合計は何人ですか。",
        promptEn: "What is the total employee count across all branches?",
        choices: ["1,020人", "1,120人", "1,220人", "1,320人"],
        correctIndex: 1,
        explanationEn: "450 + 280 + 180 + 120 + 90 = 1,120人.",
      },
    ],
  },

  // ============================================================
  // 8. Market share pie chart
  // ============================================================
  {
    id: "chart-market-share",
    title: "業界の市場シェア",
    titleEn: "Industry Market Share",
    description: "国内主要4社の市場シェアを示した円グラフです。",
    descriptionEn: "Pie chart of market share among the four leading domestic companies.",
    scenario:
      "Four companies dominate the domestic market. A社 leads with the largest share, B社 follows closely, while C社 and D社 hold smaller portions. Together these four account for the entire surveyed market.",
    chartType: "pie",
    unit: "%",
    data: [
      { label: "A社", value: 40 },
      { label: "B社", value: 30 },
      { label: "C社", value: 20 },
      { label: "D社", value: 10 },
    ],
    questions: [
      {
        promptJa: "市場シェアが最も大きい会社はどこですか。",
        promptEn: "Which company has the largest market share?",
        choices: ["A社", "B社", "C社", "D社"],
        correctIndex: 0,
        explanationEn: "A社 holds 40%, the largest slice. B社 is second at 30%.",
      },
      {
        promptJa: "A社のシェアはD社のシェアの何倍ですか。",
        promptEn: "A社's share is how many times that of D社?",
        choices: ["2倍", "3倍", "4倍", "5倍"],
        correctIndex: 2,
        explanationEn: "40% ÷ 10% = 4. A社's share is exactly four times D社's.",
      },
    ],
  },
];
