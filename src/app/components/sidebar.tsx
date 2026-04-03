import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  FileCheck, 
  Calendar, 
  BarChart3, 
  MessageSquare, 
  Settings 
} from 'lucide-react';
import { Link } from 'react-router';

interface SidebarProps {
  activePath?: string;
}

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Users, label: 'Users Management', path: '/users' },
  { icon: Briefcase, label: 'Service Providers', path: '/providers' },
  { icon: FileCheck, label: 'Document Verification', path: '/verification' },
  { icon: Calendar, label: 'Booking Management', path: '/bookings' },
  { icon: BarChart3, label: 'Reports & Analytics', path: '/reports' },
  { icon: MessageSquare, label: 'Support Tickets', path: '/support' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export function Sidebar({ activePath = '/dashboard' }: SidebarProps) {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen p-4 hidden md:block">
      <div className="space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePath === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-[#0066CC] text-white shadow-md'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-500'}`} />
              {item.label}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}