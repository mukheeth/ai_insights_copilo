# Sales Insight Copilot 🚀

An AI-powered full-stack sales analytics dashboard that transforms raw sales data into actionable business insights through natural language queries, automated forecasting, and intelligent reporting.

## ✨ Features

### Frontend (React + TailwindCSS)
- **Glassmorphism UI** with smooth animations and transitions
- **Interactive Dashboard** with real-time KPI cards and count-up animations
- **Drag & Drop Upload** for CSV/Excel files with instant preview
- **AI Chat Interface** for natural language data queries
- **Dynamic Charts** using Recharts (Line, Bar, Pie, Scatter)
- **Forecasting Dashboard** with confidence intervals
- **Executive Reports** with AI-generated insights

### Backend (FastAPI + Python)
- **Smart Data Processing** with fuzzy column matching
- **Natural Language Processing** for query interpretation
- **Automated Chart Generation** based on user intent
- **Time Series Forecasting** using trend analysis
- **AI Narrative Generation** for business insights powered by Groq
- **RESTful API** with comprehensive error handling

## 🛠️ Tech Stack

**Frontend:**
- React 18 + Vite
- TailwindCSS for styling
- Framer Motion for animations
- Recharts for data visualization
- Lucide React for icons
- Axios for API calls

**Backend:**
- FastAPI (Python)
- Pandas for data processing
- NumPy for numerical computations
- FuzzyWuzzy for column matching
- Prophet/ARIMA for forecasting (optional)
- Groq API for AI-powered insights and narratives

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn
- Python 3.8+
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sales-insight-copilot
   ```

2. **Install Frontend Dependencies**
   ```bash
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

4. **Environment Setup**
   ```bash
   # Copy environment template
   cp backend/.env.example backend/.env
   
   # Add your Groq API key for enhanced AI features (optional)
   # GROQ_API_KEY=your_groq_api_key_here
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   uvicorn main:app --reload --port 8000
   ```

2. **Start the Frontend Development Server**
   ```bash
   # In the root directory
   npm run dev
   ```

3. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

## 📊 Usage Guide

### 1. Upload Your Data
- Navigate to "Upload Data" in the sidebar
- Drag & drop your CSV or Excel file
- The system automatically detects and normalizes column names:
  - Sales/Revenue/Amount → `sales`
  - Region/Area/Zone → `region`
  - Category/Product Category → `category`
  - Order Date/Date → `order_date`

### 2. Ask Natural Language Questions
- Go to "Ask Copilot"
- Try queries like:
  - "Show sales by region last year"
  - "What are the top 5 products by revenue?"
  - "Compare Q1 vs Q2 performance"
  - "Which category has the highest profit margin?"

### 3. Generate Forecasts
- Visit the "Forecast" section
- Select your metric (Sales/Profit/Orders)
- Choose forecast period (3/6/12 months)
- Get AI-generated predictions with confidence intervals

### 4. View Executive Reports
- Check "Reports" for comprehensive business summaries
- Export PDF reports
- Share report links with stakeholders

## 🎯 Chart Types & Auto-Detection

The system automatically selects appropriate visualizations:

- **Line Charts**: Time-series data, trends over time
- **Bar Charts**: Category comparisons, top performers
- **Pie Charts**: Distribution analysis, market share
- **Scatter Plots**: Correlation analysis (sales vs profit)

## 🔧 API Endpoints

### Core Endpoints
- `POST /upload` - Upload and process data files
- `POST /ask` - Natural language query processing
- `POST /forecast` - Generate forecasts
- `POST /report` - Generate executive reports

### Example API Usage
```python
import requests

# Upload data
files = {'file': open('sales_data.csv', 'rb')}
response = requests.post('http://localhost:8000/upload', files=files)

# Ask a question
query = {
    "question": "Show sales by region",
    "schema": ["sales", "region", "category", "order_date"]
}
response = requests.post('http://localhost:8000/ask', json=query)
```

## 🎨 UI Components

### Glassmorphism Design System
- **Glass Cards**: Translucent backgrounds with backdrop blur
- **Gradient Borders**: Colorful top borders for visual hierarchy
- **Hover Effects**: Smooth scale and glow transitions
- **Color Palette**: Dark theme with purple/blue gradients

### Animation System
- **Page Transitions**: Smooth slide-in effects
- **Count-up Animations**: Animated number counters
- **Loading States**: Rotating AI icons and skeleton loaders
- **Micro-interactions**: Button hover and tap feedback

## 🤖 Groq AI Integration

### Enhanced AI Features
When you provide a Groq API key, the application unlocks advanced AI capabilities powered by **OpenAI GPT-OSS-120B**:

- **Smart Chart Insights**: AI-generated business narratives for every visualization
- **Key Insights Generation**: Bullet-point summaries with actionable recommendations  
- **Forecast Analysis**: Professional forecast summaries with business implications
- **Executive Reports**: AI-written executive summaries and strategic insights

### Why GPT-OSS-120B?
- **🧠 Massive Scale**: 120B parameters for sophisticated business analysis
- **📊 Superior Reasoning**: Advanced logical reasoning for complex data patterns
- **💼 Business Expertise**: Trained on extensive business and financial datasets
- **🎯 Contextual Understanding**: Deep comprehension of industry terminology
- **⚡ Optimized Performance**: Fine-tuned for analytical and reporting tasks

### Getting Your Groq API Key
1. Visit [Groq Console](https://console.groq.com/)
2. Sign up for a free account
3. Generate an API key
4. Add it to your `.env` file: `GROQ_API_KEY=your_key_here`
5. Test your integration: `cd backend && python test_groq.py`

### Fallback Mode
The application works perfectly without an API key using template-based insights. All core functionality remains available:
- Data upload and processing
- Chart generation and visualization  
- Forecasting with trend analysis
- Basic business insights

## 🔮 AI Features

### Smart Column Detection
Uses fuzzy string matching to automatically map your columns:
```python
# Your columns → Normalized columns
"Total Sales" → "sales"
"Product Category" → "category"
"Customer Region" → "region"
```

### Intent Recognition
Parses natural language to understand:
- **Chart Type**: "trend over time" → Line chart
- **Metrics**: "revenue", "profit", "sales"
- **Dimensions**: "by region", "by category"
- **Aggregations**: "total", "average", "top 10"

### Narrative Generation
Automatically creates business-friendly explanations:
- Chart insights and key findings
- Forecast summaries and recommendations
- Executive report narratives

## 📁 Project Structure

```
sales-insight-copilot/
├── src/                          # Frontend React app
│   ├── components/               # Reusable UI components
│   │   ├── Layout.jsx           # Main layout wrapper
│   │   ├── Navbar.jsx           # Top navigation
│   │   ├── Sidebar.jsx          # Left navigation
│   │   ├── KPICard.jsx          # Animated metric cards
│   │   └── ChartRenderer.jsx    # Dynamic chart component
│   ├── pages/                   # Main application pages
│   │   ├── Home.jsx             # Dashboard with KPIs
│   │   ├── Upload.jsx           # File upload interface
│   │   ├── AskCopilot.jsx       # Chat interface
│   │   ├── Forecast.jsx         # Forecasting dashboard
│   │   ├── Reports.jsx          # Executive reports
│   │   └── Settings.jsx         # Configuration panel
│   └── App.jsx                  # Main app component
├── backend/                     # FastAPI backend
│   ├── services/                # Business logic services
│   │   ├── data_cleaner.py      # Data normalization
│   │   ├── intent_parser.py     # NLP query parsing
│   │   ├── chart_generator.py   # Chart data generation
│   │   ├── forecast_engine.py   # Forecasting algorithms
│   │   └── narrative_generator.py # AI text generation
│   └── main.py                  # FastAPI application
├── package.json                 # Frontend dependencies
└── README.md                    # This file
```

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy the 'dist' folder
```

### Backend (Railway/Heroku/AWS)
```bash
# Dockerfile example
FROM python:3.9
COPY backend/ /app
WORKDIR /app
RUN pip install -r requirements.txt
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Recharts** for beautiful React charts
- **Framer Motion** for smooth animations
- **TailwindCSS** for utility-first styling
- **FastAPI** for modern Python web framework
- **Pandas** for powerful data manipulation

---

**Built with ❤️ for data-driven decision making**