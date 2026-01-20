# Enterprise Features Integration Guide

## Overview

This document describes the three new simulated enterprise features added to the Sales Insight Copilot application using mock JSON data. These features demonstrate Power BI integration, advanced forecasting models, and semantic business metrics without requiring real backend APIs.

---

## Feature 1: Power BI Semantic Model Simulation

### Location
- **Page**: `/powerbi` (Power BI Connector)
- **Mock Data**: `src/mock/powerbi_*.json`

### Flow
1. **Connect to Power BI** → Loads workspaces from `powerbi_workspaces.json`
2. **Select Workspace** → Loads datasets from `powerbi_datasets.json`
3. **Select Dataset** → Displays semantic model (measures + dimensions) from `semantic_model.json`
4. **Run DAX Query** → Executes query and displays results from `dax_query_results.json`
5. **View Results** → Renders bar chart using Recharts

### Files Created
- `src/mock/powerbi_workspaces.json` - 4 sample workspaces
- `src/mock/powerbi_datasets.json` - Datasets organized by workspace
- `src/mock/semantic_model.json` - Semantic models with measures, dimensions, tables
- `src/mock/dax_query_results.json` - Sample DAX query results

### Component
- `src/pages/PowerBIConnector.jsx` - Full Power BI connector interface

---

## Feature 2: Advanced Forecast Model Simulation

### Location
- **Page**: `/forecast-lab` (Forecast Lab)
- **Mock Data**: `src/mock/forecast_models.json`

### Features
- **4 Forecast Models**:
  1. Linear Regression
  2. Polynomial Regression
  3. ARIMA (Time Series)
  4. Prophet (Facebook Time Series)

### Each Model Includes
- Forecast data with historical + predicted values
- Confidence intervals (upper/lower bounds)
- Model parameters (R², coefficients, etc.)
- AI-generated narrative analysis

### Component
- `src/pages/ForecastLab.jsx` - Interactive forecast model selector with dynamic charts

---

## Feature 3: Semantic Business Metrics Library

### Location
- **Page**: `/metrics` (Metrics Library)
- **Mock Data**: `src/mock/business_metrics.json`

### Features
- **10 Business Metrics** across categories:
  - Financial (Total Revenue, Gross Profit Margin, ROI)
  - Sales (Average Order Value)
  - Customer (CLV, Churn Rate, NPS)
  - Marketing (CAC)
  - Growth (YoY Growth)
  - Recurring Revenue (MRR)

### Each Metric Includes
- Name and category
- Definition
- DAX formula
- Calculation method
- Use case
- Target value

### Component
- `src/pages/MetricsLibrary.jsx` - Searchable metrics library with modal details

---

## File Structure

```
src/
├── mock/
│   ├── powerbi_workspaces.json
│   ├── powerbi_datasets.json
│   ├── semantic_model.json
│   ├── dax_query_results.json
│   ├── forecast_models.json
│   └── business_metrics.json
├── pages/
│   ├── PowerBIConnector.jsx      (NEW)
│   ├── ForecastLab.jsx           (NEW)
│   └── MetricsLibrary.jsx        (NEW)
├── components/
│   └── Sidebar.jsx                (UPDATED)
└── App.jsx                        (UPDATED)
```

---

## Navigation Updates

### Sidebar Menu Items Added
1. **Forecast Lab** (`/forecast-lab`) - Advanced forecasting models
2. **Power BI Connector** (`/powerbi`) - Power BI integration simulation
3. **Metrics Library** (`/metrics`) - Business metrics definitions

---

## Technical Details

### Data Loading
- All data loads from local JSON files using ES6 imports
- No backend API calls required
- Simulated loading states for realistic UX

### Styling
- Consistent with existing glassmorphism design
- Uses TailwindCSS classes
- Framer Motion animations for transitions

### Charts
- Uses Recharts library (already in project)
- Bar charts for DAX query results
- Line charts for forecast visualizations

---

## Usage Examples

### Power BI Connector
1. Navigate to "Power BI Connector" in sidebar
2. Click "Connect to Power BI"
3. Select a workspace (e.g., "Sales Analytics Workspace")
4. Select a dataset (e.g., "Sales Performance Dataset")
5. Review semantic model (measures + dimensions)
6. Click "Run DAX Query" to see results

### Forecast Lab
1. Navigate to "Forecast Lab" in sidebar
2. Select a model from dropdown (Linear, Polynomial, ARIMA, Prophet)
3. View forecast chart with historical + predicted data
4. Read AI-generated narrative analysis
5. Compare models in the comparison table

### Metrics Library
1. Navigate to "Metrics Library" in sidebar
2. Filter by category (Financial, Sales, Customer, etc.)
3. Click any metric card to view details
4. Review definition, formula, calculation, use case, and target

---

## Customization

### Adding More Workspaces
Edit `src/mock/powerbi_workspaces.json`:
```json
{
  "id": "workspace-005",
  "name": "Your Workspace",
  "description": "Description here",
  ...
}
```

### Adding More Forecast Models
Edit `src/mock/forecast_models.json`:
```json
{
  "id": "your-model",
  "name": "Your Model Name",
  "forecast": [...],
  "narrative": "..."
}
```

### Adding More Metrics
Edit `src/mock/business_metrics.json`:
```json
{
  "id": "metric-011",
  "name": "Your Metric",
  "category": "Your Category",
  ...
}
```

---

## Future Enhancements (When Adding Real Backend)

### Power BI Integration
- Replace JSON imports with Power BI REST API calls
- Add OAuth2 authentication
- Real-time data refresh
- Support for custom DAX queries

### Forecast Models
- Connect to Python backend with scikit-learn/statsmodels
- Real-time model training
- Model performance metrics
- Automated model selection

### Metrics Library
- Dynamic metric calculation from live data
- Custom metric creation
- Metric performance tracking
- Automated alerts

---

## Testing

All features work independently without backend:
1. Start frontend: `npm run dev`
2. Navigate to new pages via sidebar
3. All data loads from mock JSON files
4. No API calls required

---

## Notes

- All features use simulated data for demonstration
- No real Power BI, forecasting APIs, or database connections
- Designed to look enterprise-ready for client demos
- Easy to replace mock data with real API calls later
