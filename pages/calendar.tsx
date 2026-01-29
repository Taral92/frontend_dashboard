// pages/calendar.tsx - Interactive Calendar with Daily Analytics
import { useState, useEffect } from 'react';
import Head from 'next/head';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, TrendingUp, ShoppingCart, DollarSign } from 'lucide-react';
import Card from '@/components/Card';
import Loading from '@/components/Loading';
import Navigation from '@/components/Navigation';
import { analyticsApi } from '@/lib/api';

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [paymentTrends, setPaymentTrends] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDayData, setSelectedDayData] = useState<any>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const trends = await analyticsApi.getPaymentTrends(60); // Last 60 days
      setPaymentTrends(trends);
    } catch (error) {
      console.error('Error loading calendar data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Calendar helpers
  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
    setSelectedDate(null);
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
    setSelectedDate(null);
  };

  const handleDateClick = (day: number) => {
    const selected = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    setSelectedDate(selected);
    
    // Find data for this date
    const dateString = selected.toISOString().split('T')[0];
    const dayData = paymentTrends?.trends?.find((t: any) => t.date === dateString);
    setSelectedDayData(dayData || null);
  };

  const getDataForDate = (day: number) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const dateString = date.toISOString().split('T')[0];
    return paymentTrends?.trends?.find((t: any) => t.date === dateString);
  };

  const isToday = (day: number) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    );
  };

  const isSelected = (day: number) => {
    if (!selectedDate) return false;
    return (
      day === selectedDate.getDate() &&
      currentDate.getMonth() === selectedDate.getMonth() &&
      currentDate.getFullYear() === selectedDate.getFullYear()
    );
  };

  if (loading) return <Loading />;

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const monthYear = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Generate calendar grid
  const calendarDays = [];
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(<div key={`empty-${i}`} className="h-24"></div>);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dayData = getDataForDate(day);
    const hasData = !!dayData;
    const revenue = dayData?.total_amount || 0;
    
    calendarDays.push(
      <div
        key={day}
        onClick={() => handleDateClick(day)}
        className={`h-24 border rounded-lg p-2 cursor-pointer transition-all hover:shadow-lg ${
          isToday(day)
            ? 'bg-blue-100 border-blue-500 border-2'
            : isSelected(day)
            ? 'bg-purple-100 border-purple-500 border-2'
            : hasData
            ? 'bg-green-50 border-green-200 hover:bg-green-100'
            : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex justify-between items-start">
            <span className={`font-semibold ${
              isToday(day) ? 'text-blue-700' : isSelected(day) ? 'text-purple-700' : 'text-gray-700'
            }`}>
              {day}
            </span>
            {hasData && (
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            )}
          </div>
          {hasData && (
            <div className="mt-auto">
              <p className="text-xs font-semibold text-gray-900">₹{revenue.toLocaleString()}</p>
              <div className="flex gap-1 mt-1">
                <div className="flex-1 h-1 bg-green-400 rounded"></div>
                <div className="flex-1 h-1 bg-blue-400 rounded"></div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>Calendar Analytics - Day by Day View</title>
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">📅 Calendar Analytics</h1>
          <p className="text-gray-600">Click on any date to see detailed analytics</p>
        </div>

        {/* Navigation */}
        <Navigation />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar */}
          <div className="lg:col-span-2">
            <Card title="" className="p-6">
              {/* Month Navigation */}
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={previousMonth}
                  className="p-2 hover:bg-gray-100 rounded-full transition"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <CalendarIcon className="w-6 h-6" />
                  {monthYear}
                </h2>
                
                <button
                  onClick={nextMonth}
                  className="p-2 hover:bg-gray-100 rounded-full transition"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Day Headers */}
              <div className="grid grid-cols-7 gap-2 mb-2">
                {days.map(day => (
                  <div key={day} className="text-center font-semibold text-gray-600 text-sm">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-2">
                {calendarDays}
              </div>

              {/* Legend */}
              <div className="mt-6 flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-100 border-2 border-blue-500 rounded"></div>
                  <span className="text-gray-600">Today</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-50 border border-green-200 rounded"></div>
                  <span className="text-gray-600">Has Data</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-purple-100 border-2 border-purple-500 rounded"></div>
                  <span className="text-gray-600">Selected</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Selected Day Details */}
          <div className="lg:col-span-1">
            {selectedDate && selectedDayData ? (
              <Card title={`📊 ${selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}`}>
                <div className="space-y-4">
                  {/* Total Revenue */}
                  <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
                    <p className="text-3xl font-bold text-gray-900">
                      ₹{selectedDayData.total_amount?.toLocaleString()}
                    </p>
                  </div>

                  {/* Payment Breakdown */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-50 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="w-5 h-5 text-green-600" />
                        <p className="text-sm text-gray-600">Online</p>
                      </div>
                      <p className="text-xl font-bold text-green-700">
                        ₹{selectedDayData.online_amount?.toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {((selectedDayData.online_amount / selectedDayData.total_amount) * 100).toFixed(1)}%
                      </p>
                    </div>

                    <div className="bg-blue-50 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="w-5 h-5 text-blue-600" />
                        <p className="text-sm text-gray-600">Cash</p>
                      </div>
                      <p className="text-xl font-bold text-blue-700">
                        ₹{selectedDayData.cash_amount?.toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {((selectedDayData.cash_amount / selectedDayData.total_amount) * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>

                  {/* Day Comparison */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600 mb-3">Compared to Previous Day</p>
                    {(() => {
                      const currentIndex = paymentTrends?.trends?.findIndex(
                        (t: any) => t.date === selectedDayData.date
                      );
                      const prevDay = paymentTrends?.trends?.[currentIndex + 1];
                      
                      if (!prevDay) {
                        return <p className="text-sm text-gray-500">No previous day data</p>;
                      }

                      const change = ((selectedDayData.total_amount - prevDay.total_amount) / prevDay.total_amount) * 100;
                      const isPositive = change >= 0;

                      return (
                        <div className={`flex items-center gap-2 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                          <TrendingUp className={`w-5 h-5 ${!isPositive && 'rotate-180'}`} />
                          <span className="text-lg font-bold">
                            {isPositive ? '+' : ''}{change.toFixed(2)}%
                          </span>
                        </div>
                      );
                    })()}
                  </div>

                  {/* Quick Stats */}
                  <div className="border-t pt-4">
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">Quick Stats</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Day of Week:</span>
                        <span className="font-semibold">
                          {selectedDate.toLocaleDateString('en-US', { weekday: 'long' })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Online/Cash Ratio:</span>
                        <span className="font-semibold">
                          {(selectedDayData.online_amount / selectedDayData.cash_amount).toFixed(2)}x
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ) : (
              <Card title="📊 Daily Analytics">
                <div className="text-center py-12">
                  <CalendarIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">Click on a date to view analytics</p>
                  <p className="text-sm text-gray-400 mt-2">
                    Dates with green indicators have data available
                  </p>
                </div>
              </Card>
            )}
          </div>
        </div>

        {/* Monthly Summary */}
        <div className="mt-6">
          <Card title={`📈 ${monthYear} Summary`}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {(() => {
                const monthData = paymentTrends?.trends?.filter((t: any) => {
                  const date = new Date(t.date);
                  return date.getMonth() === currentDate.getMonth() && 
                         date.getFullYear() === currentDate.getFullYear();
                }) || [];

                const totalRevenue = monthData.reduce((sum: number, d: any) => sum + (d.total_amount || 0), 0);
                const totalOnline = monthData.reduce((sum: number, d: any) => sum + (d.online_amount || 0), 0);
                const totalCash = monthData.reduce((sum: number, d: any) => sum + (d.cash_amount || 0), 0);
                const daysWithData = monthData.length;

                return (
                  <>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <p className="text-sm text-gray-600 mb-2">Total Revenue</p>
                      <p className="text-2xl font-bold text-purple-600">
                        ₹{totalRevenue.toLocaleString()}
                      </p>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <p className="text-sm text-gray-600 mb-2">Online Payments</p>
                      <p className="text-2xl font-bold text-green-600">
                        ₹{totalOnline.toLocaleString()}
                      </p>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <p className="text-sm text-gray-600 mb-2">Cash Payments</p>
                      <p className="text-2xl font-bold text-blue-600">
                        ₹{totalCash.toLocaleString()}
                      </p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600 mb-2">Days with Data</p>
                      <p className="text-2xl font-bold text-gray-600">
                        {daysWithData} / {daysInMonth}
                      </p>
                    </div>
                  </>
                );
              })()}
            </div>
          </Card>
        </div>
      </main>
    </>
  );
}