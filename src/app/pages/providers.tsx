import { useState } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Eye,
  CheckCircle,
  MessageSquare,
  UserX,
  Star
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import { Card } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

interface Provider {
  id: string;
  name: string;
  service: string;
  city: string;
  rating: number;
  reviews: number;
  totalJobs: number;
  earnings: number;
  verification: 'Verified' | 'Pending' | 'Rejected';
  status: 'Active' | 'Inactive' | 'Suspended';
  phone: string;
  email: string;
  experience: number;
}

const mockProviders: Provider[] = [
  {
    id: 'PRV-001',
    name: 'Robert Martinez',
    service: 'Plumber',
    city: 'New York',
    rating: 4.8,
    reviews: 156,
    totalJobs: 234,
    earnings: 45600,
    verification: 'Verified',
    status: 'Active',
    phone: '+1 234 567 8901',
    email: 'robert.m@provider.com',
    experience: 8,
  },
  {
    id: 'PRV-002',
    name: 'Jennifer Lee',
    service: 'Cleaner',
    city: 'Los Angeles',
    rating: 4.9,
    reviews: 203,
    totalJobs: 456,
    earnings: 67800,
    verification: 'Verified',
    status: 'Active',
    phone: '+1 234 567 8902',
    email: 'jennifer.l@provider.com',
    experience: 5,
  },
  {
    id: 'PRV-003',
    name: 'James Anderson',
    service: 'Electrician',
    city: 'Chicago',
    rating: 4.6,
    reviews: 89,
    totalJobs: 123,
    earnings: 34500,
    verification: 'Pending',
    status: 'Active',
    phone: '+1 234 567 8903',
    email: 'james.a@provider.com',
    experience: 3,
  },
  {
    id: 'PRV-004',
    name: 'Maria Garcia',
    service: 'Painter',
    city: 'Houston',
    rating: 4.7,
    reviews: 134,
    totalJobs: 189,
    earnings: 42300,
    verification: 'Verified',
    status: 'Active',
    phone: '+1 234 567 8904',
    email: 'maria.g@provider.com',
    experience: 6,
  },
  {
    id: 'PRV-005',
    name: 'William Taylor',
    service: 'Handyman',
    city: 'Phoenix',
    rating: 4.5,
    reviews: 67,
    totalJobs: 98,
    earnings: 28900,
    verification: 'Rejected',
    status: 'Suspended',
    phone: '+1 234 567 8905',
    email: 'william.t@provider.com',
    experience: 4,
  },
];

export default function ProvidersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const getVerificationBadge = (verification: Provider['verification']) => {
    const variants: Record<Provider['verification'], { bg: string; icon: JSX.Element }> = {
      Verified: { bg: 'bg-green-100 text-green-700 border-green-200', icon: <CheckCircle className="w-3 h-3 mr-1" /> },
      Pending: { bg: 'bg-yellow-100 text-yellow-700 border-yellow-200', icon: <span className="mr-1">🕐</span> },
      Rejected: { bg: 'bg-red-100 text-red-700 border-red-200', icon: <span className="mr-1">✕</span> },
    };
    return (
      <Badge className={`${variants[verification].bg} font-medium flex items-center w-fit`} variant="outline">
        {variants[verification].icon}
        {verification}
      </Badge>
    );
  };

  const getStatusBadge = (status: Provider['status']) => {
    const variants: Record<Provider['status'], string> = {
      Active: 'bg-green-100 text-green-700 border-green-200',
      Inactive: 'bg-gray-100 text-gray-700 border-gray-200',
      Suspended: 'bg-red-100 text-red-700 border-red-200',
    };
    return (
      <Badge className={`${variants[status]} font-medium`} variant="outline">
        {status}
      </Badge>
    );
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  const pendingCount = mockProviders.filter(p => p.verification === 'Pending').length;

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <Header />
      
      <div className="flex">
        <Sidebar activePath="/providers" />
        
        <main className="flex-1 p-6">
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <Card className="p-6 bg-white border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Total Service Providers</p>
              <p className="text-3xl font-bold text-gray-900">523</p>
              <p className="text-xs text-green-600 mt-2">↑ 8.3% from last week</p>
            </Card>
            <Card className="p-6 bg-white border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Pending Verification</p>
              <p className="text-3xl font-bold text-orange-600">{pendingCount}</p>
              <p className="text-xs text-gray-600 mt-2">Requires review</p>
            </Card>
            <Card className="p-6 bg-white border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Active Providers</p>
              <p className="text-3xl font-bold text-gray-900">456</p>
              <p className="text-xs text-green-600 mt-2">↑ 5% this week</p>
            </Card>
            <Card className="p-6 bg-white border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Suspended Providers</p>
              <p className="text-3xl font-bold text-gray-900">12</p>
              <p className="text-xs text-red-600 mt-2">Review required</p>
            </Card>
          </div>

          {/* Main Content */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            {/* Header */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">Service Providers</h2>
                <div className="flex items-center gap-3">
                  <Button variant="outline" className="border-orange-300 text-orange-600 hover:bg-orange-50">
                    <Badge className="mr-2 bg-orange-600">{pendingCount}</Badge>
                    Approve Pending Providers
                  </Button>
                  <Button className="bg-[#0066CC] hover:bg-[#0052A3]">
                    <Download className="w-4 h-4 mr-2" />
                    Export Report
                  </Button>
                </div>
              </div>

              {/* Search and Filters */}
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="Search by name, service type, or location..."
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
              </div>

              {/* Collapsible Filters */}
              {showFilters && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Service Category</label>
                      <Select>
                        <SelectTrigger className="border-gray-300">
                          <SelectValue placeholder="All" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All</SelectItem>
                          <SelectItem value="plumber">Plumber</SelectItem>
                          <SelectItem value="electrician">Electrician</SelectItem>
                          <SelectItem value="cleaner">Cleaner</SelectItem>
                          <SelectItem value="painter">Painter</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Status</label>
                      <Select>
                        <SelectTrigger className="border-gray-300">
                          <SelectValue placeholder="All" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All</SelectItem>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                          <SelectItem value="suspended">Suspended</SelectItem>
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
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="rejected">Rejected</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Location</label>
                      <Input placeholder="City" className="border-gray-300" />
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
                    <TableHead className="font-semibold text-gray-700">Provider ID</TableHead>
                    <TableHead className="font-semibold text-gray-700">Name</TableHead>
                    <TableHead className="font-semibold text-gray-700">Service</TableHead>
                    <TableHead className="font-semibold text-gray-700">City</TableHead>
                    <TableHead className="font-semibold text-gray-700">Rating</TableHead>
                    <TableHead className="font-semibold text-gray-700">Total Jobs</TableHead>
                    <TableHead className="font-semibold text-gray-700">Earnings</TableHead>
                    <TableHead className="font-semibold text-gray-700">Verification</TableHead>
                    <TableHead className="font-semibold text-gray-700">Status</TableHead>
                    <TableHead className="font-semibold text-gray-700">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockProviders.map((provider, idx) => (
                    <TableRow
                      key={provider.id}
                      className={`border-gray-200 hover:bg-gray-50 transition-colors ${
                        idx % 2 === 1 ? 'bg-gray-50/50' : ''
                      }`}
                    >
                      <TableCell className="font-medium text-gray-900">{provider.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-[#0066CC] to-[#FF6B35] rounded-full flex items-center justify-center text-white font-medium">
                            {provider.name.charAt(0)}
                          </div>
                          <span className="font-medium text-gray-900">{provider.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="border-blue-200 bg-blue-50 text-blue-700">
                          {provider.service}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-gray-700">{provider.city}</TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1">
                          {renderStars(provider.rating)}
                          <span className="text-xs text-gray-600">
                            {provider.rating} ({provider.reviews} reviews)
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-gray-700 font-medium">{provider.totalJobs}</TableCell>
                      <TableCell className="text-gray-900 font-semibold">${provider.earnings.toLocaleString()}</TableCell>
                      <TableCell>{getVerificationBadge(provider.verification)}</TableCell>
                      <TableCell>{getStatusBadge(provider.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedProvider(provider)}
                            className="hover:bg-blue-50"
                          >
                            <Eye className="w-4 h-4 text-blue-600" />
                          </Button>
                          <Button variant="ghost" size="sm" className="hover:bg-green-50">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          </Button>
                          <Button variant="ghost" size="sm" className="hover:bg-purple-50">
                            <MessageSquare className="w-4 h-4 text-purple-600" />
                          </Button>
                          <Button variant="ghost" size="sm" className="hover:bg-red-50">
                            <UserX className="w-4 h-4 text-red-600" />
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
              <p className="text-sm text-gray-600">Showing 1 to 5 of {mockProviders.length} entries</p>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="border-gray-300">Previous</Button>
                <Button variant="default" size="sm" className="bg-[#0066CC]">1</Button>
                <Button variant="outline" size="sm" className="border-gray-300">Next</Button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Provider Detail Modal */}
      <Dialog open={selectedProvider !== null} onOpenChange={() => setSelectedProvider(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Provider Profile</DialogTitle>
          </DialogHeader>
          {selectedProvider && (
            <div className="space-y-6">
              {/* Hero Section */}
              <div className="relative h-32 bg-gradient-to-r from-[#0066CC] to-[#FF6B35] rounded-lg">
                <div className="absolute -bottom-10 left-6">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-3xl font-bold text-[#0066CC] border-4 border-white shadow-lg">
                    {selectedProvider.name.charAt(0)}
                  </div>
                </div>
              </div>

              {/* Basic Info */}
              <div className="pt-12 px-2">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{selectedProvider.name}</h3>
                    <p className="text-gray-600">{selectedProvider.service} • {selectedProvider.experience} years experience</p>
                    <p className="text-gray-600">{selectedProvider.email} • {selectedProvider.phone}</p>
                    <p className="text-gray-600">{selectedProvider.city}</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    {getVerificationBadge(selectedProvider.verification)}
                    {getStatusBadge(selectedProvider.status)}
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="documents">Documents</TabsTrigger>
                  <TabsTrigger value="bookings">Bookings</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4">
                  {/* Performance Metrics */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Card className="p-4 bg-blue-50 border-blue-200">
                      <p className="text-sm text-gray-600 mb-1">Total Jobs</p>
                      <p className="text-2xl font-bold text-gray-900">{selectedProvider.totalJobs}</p>
                    </Card>
                    <Card className="p-4 bg-green-50 border-green-200">
                      <p className="text-sm text-gray-600 mb-1">Total Earnings</p>
                      <p className="text-2xl font-bold text-gray-900">${selectedProvider.earnings.toLocaleString()}</p>
                    </Card>
                    <Card className="p-4 bg-yellow-50 border-yellow-200">
                      <p className="text-sm text-gray-600 mb-1">Avg Rating</p>
                      <p className="text-2xl font-bold text-gray-900">{selectedProvider.rating} ⭐</p>
                    </Card>
                    <Card className="p-4 bg-purple-50 border-purple-200">
                      <p className="text-sm text-gray-600 mb-1">Response Time</p>
                      <p className="text-2xl font-bold text-gray-900">12m</p>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="documents" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {['ID Document', 'License/Certificate', 'Background Check', 'Insurance'].map((doc) => (
                      <Card key={doc} className="p-4 border-gray-200">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-semibold text-gray-900">{doc}</p>
                          {getVerificationBadge('Verified')}
                        </div>
                        <p className="text-sm text-gray-600">Uploaded on 2024-01-15</p>
                        <Button variant="outline" size="sm" className="mt-2 border-gray-300">
                          <Eye className="w-4 h-4 mr-2" />
                          View Document
                        </Button>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="bookings" className="space-y-4">
                  <p className="text-gray-600">Recent bookings will be displayed here...</p>
                </TabsContent>
              </Tabs>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <Button className="flex-1 bg-green-600 hover:bg-green-700">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Approve
                </Button>
                <Button variant="outline" className="flex-1 border-red-300 text-red-600 hover:bg-red-50">
                  Reject
                </Button>
                <Button variant="outline" className="flex-1 border-orange-300 text-orange-600 hover:bg-orange-50">
                  <UserX className="w-4 h-4 mr-2" />
                  Suspend
                </Button>
                <Button className="flex-1 bg-[#0066CC] hover:bg-[#0052A3]">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Contact
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
