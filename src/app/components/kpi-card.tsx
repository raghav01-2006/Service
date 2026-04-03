import { LucideIcon } from 'lucide-react';
import { Card } from '../components/ui/card';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  trend: number;
  icon: LucideIcon;
  iconColor: string;
  sparklineData: number[];
}

export function KPICard({ title, value, trend, icon: Icon, iconColor, sparklineData }: KPICardProps) {
  const isPositive = trend >= 0;
  const max = Math.max(...sparklineData);
  const min = Math.min(...sparklineData);
  const range = max - min;

  // Calculate normalized points for the sparkline
  const points = sparklineData
    .map((val, idx) => {
      const x = (idx / (sparklineData.length - 1)) * 100;
      const y = range === 0 ? 50 : ((max - val) / range) * 100;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow duration-200 bg-white border-gray-200">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-xl ${iconColor}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
          isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {Math.abs(trend)}%
        </div>
      </div>
      
      <div className="space-y-2">
        <p className="text-gray-600 text-sm font-medium">{title}</p>
        <p className="text-3xl font-bold text-gray-900">{value.toLocaleString()}</p>
      </div>

      {/* Sparkline */}
      <div className="mt-4 h-12">
        <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100">
          <polyline
            points={points}
            fill="none"
            stroke={isPositive ? '#10B981' : '#EF4444'}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </Card>
  );
}
