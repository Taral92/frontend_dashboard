// lib/api.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export const analyticsApi = {
  // Financial Analytics
  getFinanceOverview: async () => {
    const res = await fetch(`${API_BASE_URL}/finance/overview`);
    if (!res.ok) throw new Error('Failed to fetch finance overview');
    return res.json();
  },

  getPaymentTrends: async (days: number = 30) => {
    const res = await fetch(`${API_BASE_URL}/finance/trends?days=${days}`);
    if (!res.ok) throw new Error('Failed to fetch payment trends');
    return res.json();
  },

  getHourlyPaymentPatterns: async () => {
    const res = await fetch(`${API_BASE_URL}/finance/hourly-patterns`);
    if (!res.ok) throw new Error('Failed to fetch hourly patterns');
    return res.json();
  },

  // Order Analytics
  getPeakHours: async (days: number = 30) => {
    const res = await fetch(`${API_BASE_URL}/orders/peak-hours?days=${days}`);
    if (!res.ok) throw new Error('Failed to fetch peak hours');
    return res.json();
  },

  getDayOfWeek: async (days: number = 30) => {
    const res = await fetch(`${API_BASE_URL}/orders/day-of-week?days=${days}`);
    if (!res.ok) throw new Error('Failed to fetch day of week data');
    return res.json();
  },

  getOrderVelocity: async () => {
    const res = await fetch(`${API_BASE_URL}/orders/velocity`);
    if (!res.ok) throw new Error('Failed to fetch order velocity');
    return res.json();
  },

  getOrderFunnel: async () => {
    const res = await fetch(`${API_BASE_URL}/orders/funnel`);
    if (!res.ok) throw new Error('Failed to fetch order funnel');
    return res.json();
  },

  // Customer Analytics
  getCustomerSegmentation: async () => {
    const res = await fetch(`${API_BASE_URL}/customers/segmentation`);
    if (!res.ok) throw new Error('Failed to fetch customer segmentation');
    return res.json();
  },

  getGeographic: async () => {
    const res = await fetch(`${API_BASE_URL}/customers/geographic`);
    if (!res.ok) throw new Error('Failed to fetch geographic data');
    return res.json();
  },

  // Product Analytics
  getBestSellers: async (limit: number = 10) => {
    const res = await fetch(`${API_BASE_URL}/products/best-sellers?limit=${limit}`);
    if (!res.ok) throw new Error('Failed to fetch best sellers');
    return res.json();
  },

  getCategoryPerformance: async () => {
    const res = await fetch(`${API_BASE_URL}/products/category-performance`);
    if (!res.ok) throw new Error('Failed to fetch category performance');
    return res.json();
  },

  // Recommendations
  getBestOrderTime: async () => {
    const res = await fetch(`${API_BASE_URL}/recommendations/best-order-time`);
    if (!res.ok) throw new Error('Failed to fetch best order time');
    return res.json();
  },

  getDemandForecast: async (daysAhead: number = 7) => {
    const res = await fetch(`${API_BASE_URL}/recommendations/demand-forecast?days_ahead=${daysAhead}`);
    if (!res.ok) throw new Error('Failed to fetch demand forecast');
    return res.json();
  },

  getOperationalRecommendations: async () => {
    const res = await fetch(`${API_BASE_URL}/recommendations/operations`);
    if (!res.ok) throw new Error('Failed to fetch operational recommendations');
    return res.json();
  },
};
