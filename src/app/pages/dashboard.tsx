import { Users, Briefcase, FileCheck, XCircle } from 'lucide-react';
import { Header } from '../components/header';
import { Sidebar } from '../components/sidebar';
import { KPICard } from '../components/kpi-card';
import { UserGrowthChart } from '../components/user-growth-chart';
import { VerificationChart } from '../components/verification-chart';
import { ServiceTable } from '../components/service-table';

export default function DashboardPage() {
  // Mock data for KPI cards
  const kpiData = [
    {
      title: 'Total Users',
      value: 4420,
      trend: 12.5,
      icon: Users,
      iconColor: 'bg-gradient-to-br from-blue-500 to-blue-600',
      sparklineData: [3200, 3400, 3600, 3800, 4000, 4200, 4420],
    },
    {
      title: 'Active Service Providers',
      value: 523,
      trend: 8.3,
      icon: Briefcase,
      iconColor: 'bg-gradient-to-br from-orange-500 to-orange-600',
      sparklineData: [420, 440, 460, 480, 495, 510, 523],
    },
    {
      title: 'Document Verifications Pending',
      value: 234,
      trend: -5.2,
      icon: FileCheck,
      iconColor: 'bg-gradient-to-br from-yellow-500 to-yellow-600',
      sparklineData: [280, 270, 260, 250, 245, 240, 234],
    },
    {
      title: 'Service Cancellations',
      value: 89,
      trend: -15.8,
      icon: XCircle,
      iconColor: 'bg-gradient-to-br from-red-500 to-red-600',
      sparklineData: [120, 115, 105, 100, 95, 92, 89],
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <Header />
      
      <div className="flex">
        <Sidebar activePath="/dashboard" />
        
        <main className="flex-1 p-6">
          {/* KPI Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {kpiData.map((kpi) => (
              <KPICard
                key={kpi.title}
                title={kpi.title}
                value={kpi.value}
                trend={kpi.trend}
                icon={kpi.icon}
                iconColor={kpi.iconColor}
                sparklineData={kpi.sparklineData}
              />
            ))}
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <UserGrowthChart />
            <VerificationChart />
          </div>

          {/* Service Categories Table */}
          <ServiceTable />
        </main>
      </div>
    </div>
  );
}
