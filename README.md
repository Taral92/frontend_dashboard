# 📊 Analytics Dashboard - Next.js Frontend

Beautiful, real-time analytics dashboard for your marketplace platform.

---

## ✨ Features

- 📈 **Real-time Analytics** - Live data from FastAPI backend
- 💰 **Financial Insights** - Revenue, cash vs online payments
- 🏆 **Top Products** - Best sellers with sales data
- ⏰ **Peak Hours** - Busiest hours for orders
- 🤖 **AI Recommendations** - ML-powered business insights
- 📊 **Beautiful UI** - Clean, modern design with Tailwind CSS
- ⚡ **Fast & Responsive** - Optimized performance

---

## 🚀 Quick Start

### **Prerequisites**

- Node.js 18+ installed
- Your FastAPI backend running on http://localhost:8000

---

### **Step 1: Install Dependencies**

```bash
cd analytics-dashboard
npm install
```

This will install:
- Next.js 14
- React 18
- Tailwind CSS
- Lucide React (icons)
- And more...

---

### **Step 2: Configure API URL** (Optional)

The dashboard is pre-configured to connect to `http://localhost:8000/api/v1`

If your backend runs on a different port, edit `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8001/api/v1
```

---

### **Step 3: Start the Dashboard**

```bash
npm run dev
```

The dashboard will start on: **http://localhost:3000**

---

## 📋 Usage

### **Make Sure Backend is Running First!**

```bash
# Terminal 1 - FastAPI Backend
cd fastapi-analytics-backend
source venv/bin/activate
python run.py
# Running on http://localhost:8000
```

```bash
# Terminal 2 - Next.js Frontend
cd analytics-dashboard
npm run dev
# Running on http://localhost:3000
```

### **Open Dashboard**

Go to: **http://localhost:3000**

You'll see:
- 💰 Total revenue
- 📊 Payment breakdown (Cash vs Online)
- 📈 Peak hours chart
- 🏆 Best selling products
- 🤖 AI recommendations
- And more!

---

## 🎨 What's Included

### **Dashboard Components:**

1. **Stats Cards**
   - Total Revenue
   - Online Payment %
   - Cash Payment %
   - Weekly Growth Rate

2. **Peak Hours Section**
   - Top 5 busiest hours
   - Order count per hour
   - Revenue per hour

3. **Best Sellers**
   - Top 5 products
   - Order count
   - Total revenue

4. **Payment Breakdown**
   - Online revenue
   - Cash revenue
   - Failed payments

5. **AI Recommendations**
   - Operational insights
   - Priority-based alerts
   - Action items

---

## 📁 Project Structure

```
analytics-dashboard/
├── pages/
│   ├── index.tsx          # Main dashboard page
│   ├── _app.tsx           # App wrapper
│   └── _document.tsx      # HTML document
├── components/
│   ├── Card.tsx           # Reusable card component
│   ├── StatCard.tsx       # Statistics card
│   └── Loading.tsx        # Loading spinner
├── lib/
│   └── api.ts             # API client functions
├── styles/
│   └── globals.css        # Global styles + Tailwind
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

---

## 🔧 Available Scripts

```bash
# Development mode (with hot reload)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

---

## 🎯 API Integration

The dashboard uses the `analyticsApi` client from `lib/api.ts`:

```typescript
import { analyticsApi } from '@/lib/api';

// Fetch finance data
const data = await analyticsApi.getFinanceOverview();

// Fetch peak hours
const hours = await analyticsApi.getPeakHours(30);

// Fetch best sellers
const products = await analyticsApi.getBestSellers(10);
```

All API calls are pre-configured and typed!

---

## 🎨 Customization

### **Change Colors**

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
    }
  }
}
```

### **Add More Charts**

Install chart libraries:

```bash
npm install recharts
# or
npm install chart.js react-chartjs-2
```

### **Add New Pages**

Create new files in `pages/` directory:

```tsx
// pages/products.tsx
export default function Products() {
  return <div>Products Analytics</div>
}
```

Access at: http://localhost:3000/products

---

## 🐛 Troubleshooting

### **Error: "Failed to fetch"**

**Solution:** Make sure your FastAPI backend is running:
```bash
cd fastapi-analytics-backend
python run.py
```

### **Error: "Cannot find module"**

**Solution:** Install dependencies:
```bash
npm install
```

### **Port 3000 already in use**

**Solution:** Use a different port:
```bash
PORT=3001 npm run dev
```

### **CORS Error**

**Solution:** Make sure your FastAPI backend has CORS enabled for `http://localhost:3000`

Check `fastapi-analytics-backend/.env`:
```env
ALLOWED_ORIGINS=http://localhost:3000
```

---

## 📊 Example Screenshots

### **Dashboard Overview**
```
┌─────────────────────────────────────────────────┐
│  📊 Analytics Dashboard                         │
│  Real-time insights from your marketplace       │
├─────────────────────────────────────────────────┤
│  💰 Total Revenue    📈 Online    💵 Cash       │
│  ₹1,250,000          60%          40%           │
├─────────────────────────────────────────────────┤
│  📈 Peak Hours              🏆 Best Sellers     │
│  14:00 - 45 orders          Headphones - 68    │
│  18:00 - 52 orders          Smart Watch - 52   │
├─────────────────────────────────────────────────┤
│  🤖 AI Recommendations                          │
│  [HIGH] Peak order hours: 14:00-16:00          │
│  [MEDIUM] Promote online payments               │
└─────────────────────────────────────────────────┘
```

---

## 🚀 Deployment

### **Deploy to Vercel** (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### **Deploy to Netlify**

```bash
npm run build
# Upload the .next folder
```

### **Deploy with Docker**

```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
```

---

## 📝 Next Steps

1. ✅ Run the dashboard
2. ✅ Explore all features
3. ✅ Customize colors/branding
4. ✅ Add more analytics pages
5. ✅ Deploy to production

---

## 🎉 You're Ready!

Your analytics dashboard is ready to show real-time insights!

**Questions?** Check the main README in the parent directory.

---

**Built with ❤️ using Next.js, React, and Tailwind CSS**
# frontend_dashboard
