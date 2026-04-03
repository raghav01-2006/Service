import { useState } from 'react';
import { Download, TrendingUp, TrendingDown } from 'lucide-react';
import { Header } from '../components/header';
import { Sidebar } from '../components/sidebar';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';

const revenueData = [
  { name: 'Jan', revenue: 45000 },
  { name: 'Feb', revenue: 52000 },
  { name: 'Mar', revenue: 48000 },
  { name: 'Apr', revenue: 61000 },
  { name: 'May', revenue: 55000 },
  { name: 'Jun', revenue: 67000 },
];

const bookingsByCategoryData = [
  { name: 'Plumbing', bookings: 234 },
  { name: 'Cleaning', bookings: 456 },
  { name: 'Electrical', bookings: 189 },
  { name: 'Painting', bookings: 156 },
  { name: 'Carpentry', bookings: 123 },
  { name: 'HVAC', bookings: 98 },
];

const revenueByCategoryData = [
  { name: 'Plumbing', value: 45600, color: '#0066CC' },
  { name: 'Cleaning', value: 67800, color: '#FF6B35' },
  { name: 'Electrical', value: 34500, color: '#2ECC71' },
  { name: 'Painting', value: 42300, color: '#F39C12' },
  { name: 'Others', value: 28900, color: '#9B59B6' },
];

const topProviders = [
  { rank: 1, name: 'Jennifer Lee', service: 'Cleaner', bookings: 456, revenue: 67800, rating: 4.9, performance: 98 },
  { rank: 2, name: 'Robert Martinez', service: 'Plumber', bookings: 234, revenue: 45600, rating: 4.8, performance: 95 },
  { rank: 3, name: 'Maria Garcia', service: 'Painter', bookings: 189, revenue: 42300, rating: 4.7, performance: 92 },
  { rank: 4, name: 'James Anderson', service: 'Electrician', bookings: 156, revenue: 34500, rating: 4.6, performance: 88 },
  { rank: 5, name: 'William Taylor', service: 'Handyman', bookings: 123, revenue: 28900, rating: 4.5, performance: 85 },
];

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState('this-month');

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <Header />
      
      <div className="flex">
        <Sidebar activePath="/reports" />
        
        <main className="flex-1 p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Reports & Analytics</h2>
            <div className="flex items-center gap-3">
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-48 border-gray-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="this-week">This Week</SelectItem>
                  <SelectItem value="this-month">This Month</SelectItem>
                  <SelectItem value="last-3-months">Last 3 Months</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
              <Button className="bg-[#0066CC] hover:bg-[#0052A3]">
                <Download className="w-4 h-4 mr-2" />
                Download Report
              </Button>
            </div>
          </div>

          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
            <Card className="p-6 bg-white border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
              <p className="text-3xl font-bold text-gray-900">$328K</p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-600 font-medium">+12.5%</span>
              </div>
            </Card>
            <Card className="p-6 bg-white border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Total Bookings</p>
              <p className="text-3xl font-bold text-gray-900">1,256</p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-600 font-medium">+8.3%</span>
              </div>
            </Card>
            <Card className="p-6 bg-white border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Avg Booking Value</p>
              <p className="text-3xl font-bold text-gray-900">$261</p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-600 font-medium">+4.2%</span>
              </div>
            </Card>
            <Card className="p-6 bg-white border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Customer Satisfaction</p>
              <p className="text-3xl font-bold text-gray-900">4.7/5</p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-600 font-medium">+0.3</span>
              </div>
            </Card>
            <Card className="p-6 bg-white border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Provider Performance</p>
              <p className="text-3xl font-bold text-gray-900">91%</p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingDown className="w-4 h-4 text-red-600" />
                <span className="text-sm text-red-600 font-medium">-2.1%</span>
              </div>
            </Card>
          </div>

          {/* Revenue Analysis */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <Card className="p-6 bg-white border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="name" stroke="#6B7280" />
                  <YAxis stroke="#6B7280" />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#0066CC"
                    strokeWidth={3}
                    name="Revenue ($)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-6 bg-white border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue by Service Category</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={revenueByCategoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {revenueByCategoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Booking Metrics */}
          <Card className="p-6 bg-white border-gray-200 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Bookings by Service Category</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={bookingsByCategoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="name" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip />
                <Legend />
                <Bar dataKey="bookings" fill="#FF6B35" name="Number of Bookings" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Top Providers */}
          <Card className="p-6 bg-white border-gray-200 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Top 10 Service Providers</h3>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-200 hover:bg-transparent">
                    <TableHead className="font-semibold text-gray-700">Rank</TableHead>
                    <TableHead className="font-semibold text-gray-700">Provider Name</TableHead>
                    <TableHead className="font-semibold text-gray-700">Service</TableHead>
                    <TableHead className="font-semibold text-gray-700">Bookings</TableHead>
                    <TableHead className="font-semibold text-gray-700">Revenue</TableHead>
                    <TableHead className="font-semibold text-gray-700">Rating</TableHead>
                    <TableHead className="font-semibold text-gray-700">Performance Score</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topProviders.map((provider, idx) => (
                    <TableRow
                      key={provider.rank}
                      className={`border-gray-200 hover:bg-gray-50 transition-colors ${
                        idx % 2 === 1 ? 'bg-gray-50/50' : ''
                      }`}
                    >
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">
                            {provider.rank === 1 ? '🥇' : provider.rank === 2 ? '🥈' : provider.rank === 3 ? '🥉' : provider.rank}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-[#0066CC] to-[#FF6B35] rounded-full flex items-center justify-center text-white font-medium text-sm">
                            {provider.name.charAt(0)}
                          </div>
                          <span className="font-medium text-gray-900">{provider.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-gray-700">{provider.service}</TableCell>
                      <TableCell className="text-gray-900 font-semibold">{provider.bookings}</TableCell>
                      <TableCell className="text-gray-900 font-semibold">${provider.revenue.toLocaleString()}</TableCell>
                      <TableCell className="text-gray-700">⭐ {provider.rating}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-full bg-gray-200 rounded-full h-2 max-w-[100px]">
                            <div
                              className="bg-green-600 h-2 rounded-full"
                              style={{ width: `${provider.performance}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-gray-900">{provider.performance}%</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>

          {/* Customer Satisfaction */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6 bg-white border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Satisfaction Score</h3>
              <div className="flex items-center justify-center py-8">
                <div className="text-center">
                  <div className="text-6xl font-bold text-[#0066CC] mb-4">4.7</div>
                  <div className="flex items-center justify-center gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star} className="text-3xl">
                        {star <= 4.7 ? '⭐' : '☆'}
                      </span>
                    ))}
                  </div>
                  <p className="text-gray-600">Based on 1,256 reviews</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-white border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Rating Distribution</h3>
              <div className="space-y-3">
                {[5, 4, 3, 2, 1].map((rating) => (
                  <div key={rating} className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-700 w-8">{rating}★</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-yellow-400 h-3 rounded-full transition-all"
                        style={{ width: `${rating === 5 ? 65 : rating === 4 ? 25 : rating === 3 ? 7 : rating === 2 ? 2 : 1}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-600 w-12">
                      {rating === 5 ? '65%' : rating === 4 ? '25%' : rating === 3 ? '7%' : rating === 2 ? '2%' : '1%'}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
