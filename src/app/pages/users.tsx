import { useState } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Grid3x3, 
  List, 
  Calendar,
  Eye,
  Edit,
  Ban,
  Trash2,
  UserX
} from 'lucide-react';
import { Header } from '../components/header';
import { Sidebar } from '../components/sidebar';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Checkbox } from '../components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import { Card } from '../components/ui/card';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  registrationDate: string;
  totalBookings: number;
  spent: number;
  status: 'Active' | 'Inactive' | 'Suspended' | 'Banned';
  avatar?: string;
  lastLogin: string;
  documents: number;
}

const mockUsers: User[] = [
  {
    id: 'USR-001',
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '+1 234 567 8901',
    registrationDate: '2024-01-15',
    totalBookings: 45,
    spent: 4250,
    status: 'Active',
    lastLogin: '2026-03-28',
    documents: 3,
  },
  {
    id: 'USR-002',
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '+1 234 567 8902',
    registrationDate: '2024-02-20',
    totalBookings: 32,
    spent: 3100,
    status: 'Active',
    lastLogin: '2026-03-27',
    documents: 2,
  },
  {
    id: 'USR-003',
    name: 'Michael Brown',
    email: 'michael.b@email.com',
    phone: '+1 234 567 8903',
    registrationDate: '2024-03-10',
    totalBookings: 12,
    spent: 890,
    status: 'Inactive',
    lastLogin: '2026-03-15',
    documents: 1,
  },
  {
    id: 'USR-004',
    name: 'Emily Davis',
    email: 'emily.davis@email.com',
    phone: '+1 234 567 8904',
    registrationDate: '2024-01-05',
    totalBookings: 67,
    spent: 6750,
    status: 'Active',
    lastLogin: '2026-03-29',
    documents: 4,
  },
  {
    id: 'USR-005',
    name: 'David Wilson',
    email: 'david.w@email.com',
    phone: '+1 234 567 8905',
    registrationDate: '2024-02-28',
    totalBookings: 5,
    spent: 450,
    status: 'Suspended',
    lastLogin: '2026-03-20',
    documents: 2,
  },
];

export default function UsersManagementPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const getStatusBadge = (status: User['status']) => {
    const variants: Record<User['status'], string> = {
      Active: 'bg-green-100 text-green-700 border-green-200',
      Inactive: 'bg-gray-100 text-gray-700 border-gray-200',
      Suspended: 'bg-orange-100 text-orange-700 border-orange-200',
      Banned: 'bg-red-100 text-red-700 border-red-200',
    };
    return (
      <Badge className={`${variants[status]} font-medium`} variant="outline">
        {status}
      </Badge>
    );
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <Header />
      
      <div className="flex">
        <Sidebar activePath="/users" />
        
        <main className="flex-1 p-6">
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <Card className="p-6 bg-white border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Total Users</p>
              <p className="text-3xl font-bold text-gray-900">4,420</p>
              <p className="text-xs text-green-600 mt-2">↑ 12.5% from last week</p>
            </Card>
            <Card className="p-6 bg-white border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Active Users</p>
              <p className="text-3xl font-bold text-gray-900">3,876</p>
              <p className="text-xs text-green-600 mt-2">↑ 8.3% this week</p>
            </Card>
            <Card className="p-6 bg-white border-gray-200">
              <p className="text-sm text-gray-600 mb-1">New Users</p>
              <p className="text-3xl font-bold text-gray-900">234</p>
              <p className="text-xs text-green-600 mt-2">↑ 15% this week</p>
            </Card>
            <Card className="p-6 bg-white border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Suspended Users</p>
              <p className="text-3xl font-bold text-gray-900">89</p>
              <p className="text-xs text-red-600 mt-2">↓ 5% from last week</p>
            </Card>
          </div>

          {/* Main Content */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            {/* Header */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">Users Management</h2>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    className="border-gray-300"
                    onClick={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}
                  >
                    {viewMode === 'list' ? <Grid3x3 className="w-4 h-4" /> : <List className="w-4 h-4" />}
                  </Button>
                  <Button className="bg-[#0066CC] hover:bg-[#0052A3]">
                    <Download className="w-4 h-4 mr-2" />
                    Export Users
                  </Button>
                </div>
              </div>

              {/* Search and Filters */}
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="Search users by name, email, or phone..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 border-gray-300"
                  />
                </div>
                <Button
                  variant="outline"
                  className="border-gray-300"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <Input type="date" className="w-40 border-gray-300" />
                  <span className="text-gray-500">to</span>
                  <Input type="date" className="w-40 border-gray-300" />
                </div>
              </div>

              {/* Collapsible Filters */}
              {showFilters && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Status</label>
                      <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All</SelectItem>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                          <SelectItem value="suspended">Suspended</SelectItem>
                          <SelectItem value="banned">Banned</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Verification</label>
                      <Select>
                        <SelectTrigger className="border-gray-300">
                          <SelectValue placeholder="All" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All</SelectItem>
                          <SelectItem value="verified">Verified</SelectItem>
                          <SelectItem value="unverified">Unverified</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Location</label>
                      <Input placeholder="City/State" className="border-gray-300" />
                    </div>
                    <div className="flex items-end gap-2">
                      <Button className="bg-[#0066CC] hover:bg-[#0052A3]">Apply</Button>
                      <Button variant="outline" className="border-gray-300">Reset</Button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-200 hover:bg-transparent">
                    <TableHead className="w-12">
                      <Checkbox />
                    </TableHead>
                    <TableHead className="font-semibold text-gray-700">User ID</TableHead>
                    <TableHead className="font-semibold text-gray-700">Name</TableHead>
                    <TableHead className="font-semibold text-gray-700">Email</TableHead>
                    <TableHead className="font-semibold text-gray-700">Phone</TableHead>
                    <TableHead className="font-semibold text-gray-700">Registration Date</TableHead>
                    <TableHead className="font-semibold text-gray-700">Total Bookings</TableHead>
                    <TableHead className="font-semibold text-gray-700">Spent</TableHead>
                    <TableHead className="font-semibold text-gray-700">Status</TableHead>
                    <TableHead className="font-semibold text-gray-700">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockUsers.map((user, idx) => (
                    <TableRow
                      key={user.id}
                      className={`border-gray-200 hover:bg-gray-50 transition-colors ${
                        idx % 2 === 1 ? 'bg-gray-50/50' : ''
                      }`}
                    >
                      <TableCell>
                        <Checkbox />
                      </TableCell>
                      <TableCell className="font-medium text-gray-900">{user.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-[#0066CC] to-[#FF6B35] rounded-full flex items-center justify-center text-white font-medium">
                            {user.name.charAt(0)}
                          </div>
                          <span className="font-medium text-gray-900">{user.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-gray-700">{user.email}</TableCell>
                      <TableCell className="text-gray-700">{user.phone}</TableCell>
                      <TableCell className="text-gray-700">{user.registrationDate}</TableCell>
                      <TableCell className="text-gray-700 font-medium">{user.totalBookings}</TableCell>
                      <TableCell className="text-gray-900 font-semibold">${user.spent}</TableCell>
                      <TableCell>{getStatusBadge(user.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedUser(user)}
                            className="hover:bg-blue-50"
                          >
                            <Eye className="w-4 h-4 text-blue-600" />
                          </Button>
                          <Button variant="ghost" size="sm" className="hover:bg-green-50">
                            <Edit className="w-4 h-4 text-green-600" />
                          </Button>
                          <Button variant="ghost" size="sm" className="hover:bg-orange-50">
                            <UserX className="w-4 h-4 text-orange-600" />
                          </Button>
                          <Button variant="ghost" size="sm" className="hover:bg-red-50">
                            <Ban className="w-4 h-4 text-red-600" />
                          </Button>
                          <Button variant="ghost" size="sm" className="hover:bg-red-50">
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            <div className="p-4 border-t border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Show</span>
                <Select value={pageSize.toString()} onValueChange={(val) => setPageSize(Number(val))}>
                  <SelectTrigger className="w-20 border-gray-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="25">25</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                    <SelectItem value="100">100</SelectItem>
                  </SelectContent>
                </Select>
                <span className="text-sm text-gray-600">entries</span>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="border-gray-300">
                  Previous
                </Button>
                <Button variant="default" size="sm" className="bg-[#0066CC]">
                  1
                </Button>
                <Button variant="outline" size="sm" className="border-gray-300">
                  2
                </Button>
                <Button variant="outline" size="sm" className="border-gray-300">
                  3
                </Button>
                <Button variant="outline" size="sm" className="border-gray-300">
                  Next
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* User Profile Modal */}
      <Dialog open={selectedUser !== null} onOpenChange={() => setSelectedUser(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>User Profile</DialogTitle>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-6">
              {/* User Avatar and Basic Info */}
              <div className="flex items-start gap-4">
                <div className="w-20 h-20 bg-gradient-to-br from-[#0066CC] to-[#FF6B35] rounded-full flex items-center justify-center text-white text-3xl font-bold">
                  {selectedUser.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900">{selectedUser.name}</h3>
                  <p className="text-gray-600">{selectedUser.email}</p>
                  <p className="text-gray-600">{selectedUser.phone}</p>
                  <div className="mt-2">{getStatusBadge(selectedUser.status)}</div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Total Bookings</p>
                  <p className="text-2xl font-bold text-gray-900">{selectedUser.totalBookings}</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Total Spent</p>
                  <p className="text-2xl font-bold text-gray-900">${selectedUser.spent}</p>
                </div>
                <div className="p-4 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Avg Rating</p>
                  <p className="text-2xl font-bold text-gray-900">4.8 ⭐</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Documents</p>
                  <p className="text-2xl font-bold text-gray-900">{selectedUser.documents}</p>
                </div>
              </div>

              {/* Additional Info */}
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Registration Date:</span>
                  <span className="font-medium text-gray-900">{selectedUser.registrationDate}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Last Login:</span>
                  <span className="font-medium text-gray-900">{selectedUser.lastLogin}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button variant="outline" className="flex-1 border-orange-300 text-orange-600 hover:bg-orange-50">
                  <UserX className="w-4 h-4 mr-2" />
                  Suspend User
                </Button>
                <Button variant="outline" className="flex-1 border-red-300 text-red-600 hover:bg-red-50">
                  <Ban className="w-4 h-4 mr-2" />
                  Ban User
                </Button>
                <Button className="flex-1 bg-[#0066CC] hover:bg-[#0052A3]">
                  Send Message
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
