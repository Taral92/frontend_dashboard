// pages/index.tsx - ENHANCED with Charts & Day-by-Day Analysis
import { useEffect, useState } from 'react';
import Head from 'next/head';
import { 
  DollarSign, 
  TrendingUp, 
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  AlertCircle
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import StatCard from '@/components/StatCard';
import Card from '@/components/Card';
import Loading from '@/components/Loading';
import { analyticsApi } from '@/lib/api';
import Navigation from '@/components/Navigation';

// Register ChartJS
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [financeData, setFinanceData] = useState<any>(null);
  const [peakHours, setPeakHours] = useState<any[]>([]);
  const [dayOfWeek, setDayOfWeek] = useState<any[]>([]);
  const [paymentTrends, setPaymentTrends] = useState<any>(null);
  const [bestSellers, setBestSellers] = useState<any[]>([]);
  const [orderVelocity, setOrderVelocity] = useState<any>(null);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [categoryPerformance, setCategoryPerformance] = useState<any[]>([]);
  const [geographic, setGeographic] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [finance, hours, days, trends, sellers, velocity, recs, categories, geo] = await Promise.all([
        analyticsApi.getFinanceOverview(),
        analyticsApi.getPeakHours(30),
        analyticsApi.getDayOfWeek(30),
        analyticsApi.getPaymentTrends(30),
        analyticsApi.getBestSellers(10),
        analyticsApi.getOrderVelocity(),
        analyticsApi.getOperationalRecommendations(),
        analyticsApi.getCategoryPerformance(),
        analyticsApi.getGeographic()
      ]);

      setFinanceData(finance);
      setPeakHours(hours);
      setDayOfWeek(days);
      setPaymentTrends(trends);
      setBestSellers(sellers);
      setOrderVelocity(velocity);
      setRecommendations(recs);
      setCategoryPerformance(categories);
      setGeographic(geo);
    } catch (err: any) {
      console.error('Error loading data:', err);
      setError(err.message || 'Failed to load analytics data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Error Loading Analytics</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={loadData}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  // Chart Data
  const peakHoursChartData = {
    labels: peakHours.map(h => `${h.hour}:00`),
    datasets: [{
      label: 'Orders',
      data: peakHours.map(h => h.order_count),
      backgroundColor: 'rgba(59, 130, 246, 0.6)',
      borderColor: 'rgba(59, 130, 246, 1)',
      borderWidth: 2,
    }],
  };

  const dayOfWeekChartData = {
    labels: dayOfWeek.map(d => d.day),
    datasets: [{
      label: 'Orders',
      data: dayOfWeek.map(d => d.order_count),
      backgroundColor: [
        'rgba(239, 68, 68, 0.6)', 'rgba(249, 115, 22, 0.6)', 'rgba(234, 179, 8, 0.6)',
        'rgba(34, 197, 94, 0.6)', 'rgba(59, 130, 246, 0.6)', 'rgba(139, 92, 246, 0.6)',
        'rgba(236, 72, 153, 0.6)',
      ],
      borderWidth: 2,
    }],
  };

  const dailyTrendsChartData = {
    labels: paymentTrends?.trends?.map((t: any) => 
      new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    ) || [],
    datasets: [
      {
        label: 'Online Payments',
        data: paymentTrends?.trends?.map((t: any) => t.online_amount) || [],
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Cash Payments',
        data: paymentTrends?.trends?.map((t: any) => t.cash_amount) || [],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Total Revenue',
        data: paymentTrends?.trends?.map((t: any) => t.total_amount) || [],
        borderColor: 'rgb(139, 92, 246)',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const paymentModeChartData = {
    labels: ['Online', 'Cash'],
    datasets: [{
      data: [financeData?.online_revenue || 0, financeData?.cash_revenue || 0],
      backgroundColor: ['rgba(34, 197, 94, 0.8)', 'rgba(59, 130, 246, 0.8)'],
      borderColor: ['rgba(34, 197, 94, 1)', 'rgba(59, 130, 246, 1)'],
      borderWidth: 2,
    }],
  };

  const categoryChartData = {
    labels: categoryPerformance.slice(0, 8).map((c: any) => c.category_name),
    datasets: [{
      label: 'Revenue',
      data: categoryPerformance.slice(0, 8).map((c: any) => c.total_revenue),
      backgroundColor: 'rgba(139, 92, 246, 0.6)',
      borderColor: 'rgba(139, 92, 246, 1)',
      borderWidth: 2,
    }],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'top' as const } },
  };

  return (
    <>
      <Head>
        <title>Analytics Dashboard - Day by Day Analysis</title>
      </Head>
      <Navigation />

      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">📊 Analytics Dashboard</h1>
          <p className="text-gray-600">Real-time insights with day-by-day analysis</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Revenue" value={`₹${financeData?.total_revenue?.toLocaleString() || 0}`} icon={DollarSign} />
          <StatCard title="Online Payments" value={`${financeData?.online_percentage || 0}%`} icon={TrendingUp} 
            trend={{ value: financeData?.online_percentage || 0, isPositive: true }} />
          <StatCard title="Cash Payments" value={`${financeData?.cash_percentage || 0}%`} icon={DollarSign} />
          <StatCard title="Weekly Growth" value={`${orderVelocity?.weekly?.growth_rate?.toFixed(1) || 0}%`} icon={BarChart3}
            trend={{ value: orderVelocity?.weekly?.growth_rate || 0, isPositive: (orderVelocity?.weekly?.growth_rate || 0) > 0 }} />
        </div>

        {/* DAY BY DAY ANALYSIS */}
        <Card title="📅 Day-by-Day Revenue Analysis (Last 30 Days)" className="mb-8">
          <div className="h-96">
            <Line data={dailyTrendsChartData} options={chartOptions} />
          </div>
          
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Online</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cash</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Trend</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paymentTrends?.trends?.slice(0, 10).map((day: any, index: number) => {
                  const prevDay = paymentTrends?.trends?.[index + 1];
                  const change = prevDay ? ((day.total_amount - prevDay.total_amount) / prevDay.total_amount * 100) : 0;
                  const isPositive = change >= 0;
                  
                  return (
                    <tr key={day.date} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-semibold">
                        ₹{day.online_amount?.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 font-semibold">
                        ₹{day.cash_amount?.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                        ₹{day.total_amount?.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className={`inline-flex items-center ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                          {isPositive ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
                          {Math.abs(change).toFixed(1)}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card title="📈 Peak Hours Analysis">
            <div className="h-80"><Bar data={peakHoursChartData} options={chartOptions} /></div>
          </Card>

          <Card title="📊 Orders by Day of Week">
            <div className="h-80"><Bar data={dayOfWeekChartData} options={chartOptions} /></div>
          </Card>

          <Card title="💳 Payment Mode Distribution">
            <div className="h-80 flex items-center justify-center">
              <div className="w-64"><Doughnut data={paymentModeChartData} /></div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-sm text-gray-600">Online</p>
                <p className="text-2xl font-bold text-green-600">₹{financeData?.online_revenue?.toLocaleString()}</p>
                <p className="text-xs text-gray-500">{financeData?.online_percentage}%</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Cash</p>
                <p className="text-2xl font-bold text-blue-600">₹{financeData?.cash_revenue?.toLocaleString()}</p>
                <p className="text-xs text-gray-500">{financeData?.cash_percentage}%</p>
              </div>
            </div>
          </Card>

          <Card title="🏷️ Category Performance">
            <div className="h-80"><Bar data={categoryChartData} options={chartOptions} /></div>
          </Card>
        </div>

        {/* Best Sellers & Top Cities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card title="🏆 Top 10 Best Sellers">
            <div className="space-y-3">
              {bestSellers.map((product, index) => (
                <div key={product.product_id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                  <div className="flex items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${
                      index === 0 ? 'bg-yellow-100 text-yellow-600' :
                      index === 1 ? 'bg-gray-100 text-gray-600' :
                      index === 2 ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'
                    }`}>
                      <span className="font-bold">#{index + 1}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{product.product_name}</p>
                      <p className="text-sm text-gray-500">{product.order_count} orders • {product.total_quantity} units</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">₹{product.total_revenue?.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">Avg: ₹{product.avg_price?.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card title="🗺️ Top Cities by Revenue">
            <div className="space-y-3">
              {geographic.slice(0, 10).map((location: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                      <span className="text-purple-600 font-bold">#{index + 1}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{location.city}, {location.state}</p>
                      <p className="text-sm text-gray-500">{location.order_count} orders • {location.customer_count} customers</p>
                    </div>
                  </div>
                  <p className="font-bold text-purple-600">₹{location.revenue?.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Recommendations */}
        <Card title="🤖 AI-Powered Recommendations" className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recommendations.slice(0, 3).map((rec, index) => (
              <div key={index} className={`p-4 rounded-lg border-2 ${
                rec.priority === 'high' ? 'bg-red-50 border-red-300' :
                rec.priority === 'medium' ? 'bg-yellow-50 border-yellow-300' : 'bg-blue-50 border-blue-300'
              }`}>
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    rec.priority === 'high' ? 'bg-red-200 text-red-800' :
                    rec.priority === 'medium' ? 'bg-yellow-200 text-yellow-800' : 'bg-blue-200 text-blue-800'
                  }`}>{rec.priority.toUpperCase()}</span>
                  <span className="text-xs text-gray-600 uppercase">{rec.type}</span>
                </div>
                <p className="font-bold text-gray-900 mb-2">{rec.message}</p>
                <p className="text-sm text-gray-700 mb-3">{rec.action_required}</p>
                <p className="text-xs text-green-600 font-medium">💡 {rec.expected_impact}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 mb-3">Last updated: {new Date().toLocaleString()}</p>
          <button onClick={loadData} className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 shadow-lg font-semibold">
            🔄 Refresh Data
          </button>
        </div>
      </main>
    </>
  );
}
