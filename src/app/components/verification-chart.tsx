import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { status: 'Verified', count: 1847, color: '#10B981' },
  { status: 'Pending', count: 234, color: '#F59E0B' },
  { status: 'Rejected', count: 89, color: '#EF4444' },
];

export function VerificationChart() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Document Verification Status</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} key="verification-chart">
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="status" stroke="#6B7280" style={{ fontSize: '12px' }} />
          <YAxis stroke="#6B7280" style={{ fontSize: '12px' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #E5E7EB',
              borderRadius: '8px',
              padding: '8px 12px',
            }}
          />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
          <Bar dataKey="count" name="Documents" radius={[8, 8, 0, 0]} key="documents-bar">
            {data.map((entry, index) => (
              <Cell key={`cell-${entry.status}-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}