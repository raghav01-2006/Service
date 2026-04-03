import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { month: 'Jan', users: 1200, providers: 145 },
  { month: 'Feb', users: 1450, providers: 178 },
  { month: 'Mar', users: 1680, providers: 205 },
  { month: 'Apr', users: 1920, providers: 234 },
  { month: 'May', users: 2180, providers: 267 },
  { month: 'Jun', users: 2450, providers: 298 },
  { month: 'Jul', users: 2720, providers: 332 },
  { month: 'Aug', users: 3020, providers: 371 },
  { month: 'Sep', users: 3350, providers: 405 },
  { month: 'Oct', users: 3680, providers: 442 },
  { month: 'Nov', users: 4050, providers: 486 },
  { month: 'Dec', users: 4420, providers: 523 },
];

export function UserGrowthChart() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">User Growth & Service Provider Adoption</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} key="user-growth-chart">
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="month" stroke="#6B7280" style={{ fontSize: '12px' }} />
          <YAxis stroke="#6B7280" style={{ fontSize: '12px' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #E5E7EB',
              borderRadius: '8px',
              padding: '8px 12px',
            }}
          />
          <Legend
            wrapperStyle={{ paddingTop: '20px' }}
            iconType="line"
          />
          <Line
            type="monotone"
            dataKey="users"
            stroke="#0066CC"
            strokeWidth={3}
            name="Total Users"
            dot={{ fill: '#0066CC', r: 4 }}
            activeDot={{ r: 6 }}
            key="users-line"
          />
          <Line
            type="monotone"
            dataKey="providers"
            stroke="#FF6B35"
            strokeWidth={3}
            name="Service Providers"
            dot={{ fill: '#FF6B35', r: 4 }}
            activeDot={{ r: 6 }}
            key="providers-line"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}