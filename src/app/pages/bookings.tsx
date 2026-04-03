import { useState } from 'react';
import { 
  Search, 
  Filter, 
  Calendar as CalendarIcon,
  Eye,
  Edit,
  XCircle,
  CheckCircle,
  Clock,
  MapPin,
  User,
  Briefcase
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

interface Booking {
  id: string;
  userName: string;
  providerName: string;
  service: string;
  dateTime: string;
  location: string;
  amount: number;
  status: 'Pending' | 'Confirmed' | 'In Progress' | 'Completed' | 'Cancelled';
  userPhone: string;
  userEmail: string;
  providerPhone: string;
  providerRating: number;
  duration: string;
}

const mockBookings: Booking[] = [
  {
    id: 'BKG-001',
    userName: 'John Smith',
    providerName: 'Robert Martinez',
    service: 'Plumbing Service',
    dateTime: '2026-03-30 10:00 AM',
    location: '123 Main St, New York',
    amount: 150,
    status: 'Pending',
    userPhone: '+1 234 567 8901',
    userEmail: 'john.smith@email.com',
    providerPhone: '+1 234 567 8901',
    providerRating: 4.8,
    duration: '2 hours',
  },
  {
    id: 'BKG-002',
    userName: 'Sarah Johnson',
    providerName: 'Jennifer Lee',
    service: 'House Cleaning',
    dateTime: '2026-03-29 2:00 PM',
    location: '456 Oak Ave, Los Angeles',
    amount: 120,
    status: 'Confirmed',
    userPhone: '+1 234 567 8902',
    userEmail: 'sarah.j@email.com',
    providerPhone: '+1 234 567 8902',
    providerRating: 4.9,
    duration: '3 hours',
  },
  {
    id: 'BKG-003',
    userName: 'Michael Brown',
    providerName: 'James Anderson',
    service: 'Electrical Repair',
    dateTime: '2026-03-29 9:00 AM',
    location: '789 Pine Rd, Chicago',
    amount: 200,
    status: 'In Progress',
    userPhone: '+1 234 567 8903',
    userEmail: 'michael.b@email.com',
    providerPhone: '+1 234 567 8903',
    providerRating: 4.6,
    duration: '4 hours',
  },
  {
    id: 'BKG-004',
    userName: 'Emily Davis',
    providerName: 'Maria Garcia',
    service: 'Painting Service',
    dateTime: '2026-03-28 11:00 AM',
    location: '321 Elm St, Houston',
    amount: 300,
    status: 'Completed',
    userPhone: '+1 234 567 8904',
    userEmail: 'emily.davis@email.com',
    providerPhone: '+1 234 567 8904',
    providerRating: 4.7,
    duration: '6 hours',
  },
  {
    id: 'BKG-005',
    userName: 'David Wilson',
    providerName: 'William Taylor',
    service: 'Handyman Service',
    dateTime: '2026-03-27 3:00 PM',
    location: '654 Maple Dr, Phoenix',
    amount: 100,
    status: 'Cancelled',
    userPhone: '+1 234 567 8905',
    userEmail: 'david.w@email.com',
    providerPhone: '+1 234 567 8905',
    providerRating: 4.5,
    duration: '2 hours',
  },
];

export default function BookingsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');

  const getStatusBadge = (status: Booking['status']) => {
    const variants: Record<Booking['status'], string> = {
      Pending: 'bg-blue-100 text-blue-700 border-blue-200',
      Confirmed: 'bg-green-100 text-green-700 border-green-200',
      'In Progress': 'bg-orange-100 text-orange-700 border-orange-200',
      Completed: 'bg-gray-100 text-gray-700 border-gray-200',
      Cancelled: 'bg-red-100 text-red-700 border-red-200',
    };
    return (
      <Badge className={`${variants[status]} font-medium`} variant="outline">
        {status}
      </Badge>
    );
  };

  const getStatusCount = (status: Booking['status']) => {
    return mockBookings.filter(b => b.status === status).length;
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <Header />
      
      <div className="flex">
        <Sidebar activePath="/bookings" />
        
        <main className="flex-1 p-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
            <Card className="p-4 bg-white border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Total Bookings</p>
              <p className="text-2xl font-bold text-gray-900">{mockBookings.length}</p>
            </Card>
            <Card className="p-4 bg-blue-50 border-blue-200">
              <p className="text-sm text-gray-600 mb-1">Pending</p>
              <p className="text-2xl font-bold text-blue-700">{getStatusCount('Pending')}</p>
            </Card>
            <Card className="p-4 bg-green-50 border-green-200">
              <p className="text-sm text-gray-600 mb-1">Confirmed</p>
              <p className="text-2xl font-bold text-green-700">{getStatusCount('Confirmed')}</p>
            </Card>
            <Card className="p-4 bg-orange-50 border-orange-200">
              <p className="text-sm text-gray-600 mb-1">In Progress</p>
              <p className="text-2xl font-bold text-orange-700">{getStatusCount('In Progress')}</p>
            </Card>
            <Card className="p-4 bg-gray-50 border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Completed</p>
              <p className="text-2xl font-bold text-gray-700">{getStatusCount('Completed')}</p>
            </Card>
          </div>

          {/* Main Content */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            {/* Header */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">Bookings</h2>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    className={`border-gray-300 ${viewMode === 'calendar' ? 'bg-gray-100' : ''}`}
                    onClick={() => setViewMode('calendar')}
                  >
                    <CalendarIcon className="w-4 h-4 mr-2" />
                    Calendar
                  </Button>
                  <Button
                    variant="outline"
                    className={`border-gray-300 ${viewMode === 'list' ? 'bg-gray-100' : ''}`}
                    onClick={() => setViewMode('list')}
                  >
                    List View
                  </Button>
                </div>
              </div>

              {/* Search and Filters */}
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="Search bookings by ID, user, or provider..."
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
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Status</label>
                      <Select>
                        <SelectTrigger className="border-gray-300">
                          <SelectValue placeholder="All" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="confirmed">Confirmed</SelectItem>
                          <SelectItem value="in-progress">In Progress</SelectItem>
                          <SelectItem value="completed">Completed</SelectItem>
                          <SelectItem value="cancelled">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Service Category</label>
                      <Select>
                        <SelectTrigger className="border-gray-300">
                          <SelectValue placeholder="All" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All</SelectItem>
                          <SelectItem value="plumber">Plumbing</SelectItem>
                          <SelectItem value="cleaning">Cleaning</SelectItem>
                          <SelectItem value="electrical">Electrical</SelectItem>
                          <SelectItem value="painting">Painting</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Date From</label>
                      <Input type="date" className="border-gray-300" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Date To</label>
                      <Input type="date" className="border-gray-300" />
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
                    <TableHead className="font-semibold text-gray-700">Booking ID</TableHead>
                    <TableHead className="font-semibold text-gray-700">User</TableHead>
                    <TableHead className="font-semibold text-gray-700">Provider</TableHead>
                    <TableHead className="font-semibold text-gray-700">Service</TableHead>
                    <TableHead className="font-semibold text-gray-700">Date & Time</TableHead>
                    <TableHead className="font-semibold text-gray-700">Location</TableHead>
                    <TableHead className="font-semibold text-gray-700">Amount</TableHead>
                    <TableHead className="font-semibold text-gray-700">Status</TableHead>
                    <TableHead className="font-semibold text-gray-700">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockBookings.map((booking, idx) => (
                    <TableRow
                      key={booking.id}
                      className={`border-gray-200 hover:bg-gray-50 transition-colors ${
                        idx % 2 === 1 ? 'bg-gray-50/50' : ''
                      }`}
                    >
                      <TableCell className="font-medium text-gray-900">{booking.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-[#0066CC] to-[#FF6B35] rounded-full flex items-center justify-center text-white font-medium text-sm">
                            {booking.userName.charAt(0)}
                          </div>
                          <span className="font-medium text-gray-900">{booking.userName}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white font-medium text-sm">
                            {booking.providerName.charAt(0)}
                          </div>
                          <span className="font-medium text-gray-900">{booking.providerName}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-gray-700">{booking.service}</TableCell>
                      <TableCell className="text-gray-700">{booking.dateTime}</TableCell>
                      <TableCell className="text-gray-700">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-gray-400" />
                          <span className="text-sm">{booking.location.substring(0, 20)}...</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-gray-900 font-semibold">${booking.amount}</TableCell>
                      <TableCell>{getStatusBadge(booking.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedBooking(booking)}
                            className="hover:bg-blue-50"
                          >
                            <Eye className="w-4 h-4 text-blue-600" />
                          </Button>
                          <Button variant="ghost" size="sm" className="hover:bg-green-50">
                            <Edit className="w-4 h-4 text-green-600" />
                          </Button>
                          {booking.status === 'Pending' && (
                            <Button variant="ghost" size="sm" className="hover:bg-red-50">
                              <XCircle className="w-4 h-4 text-red-600" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            <div className="p-4 border-t border-gray-200 flex items-center justify-between">
              <p className="text-sm text-gray-600">Showing 1 to {mockBookings.length} of {mockBookings.length} entries</p>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="border-gray-300">Previous</Button>
                <Button variant="default" size="sm" className="bg-[#0066CC]">1</Button>
                <Button variant="outline" size="sm" className="border-gray-300">Next</Button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Booking Detail Modal */}
      <Dialog open={selectedBooking !== null} onOpenChange={() => setSelectedBooking(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Booking Details</DialogTitle>
          </DialogHeader>
          {selectedBooking && (
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{selectedBooking.id}</h3>
                  <p className="text-gray-600">{selectedBooking.service}</p>
                </div>
                {getStatusBadge(selectedBooking.status)}
              </div>

              <Tabs defaultValue="details" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="details">Details</TabsTrigger>
                  <TabsTrigger value="timeline">Timeline</TabsTrigger>
                  <TabsTrigger value="notes">Notes</TabsTrigger>
                </TabsList>

                <TabsContent value="details" className="space-y-4">
                  {/* User and Provider Section */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* User */}
                    <Card className="p-4 border-gray-200">
                      <div className="flex items-center gap-2 mb-3">
                        <User className="w-5 h-5 text-[#0066CC]" />
                        <h4 className="font-semibold text-gray-900">User</h4>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#0066CC] to-[#FF6B35] rounded-full flex items-center justify-center text-white font-bold">
                          {selectedBooking.userName.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900">{selectedBooking.userName}</p>
                          <p className="text-sm text-gray-600">{selectedBooking.userEmail}</p>
                          <p className="text-sm text-gray-600">{selectedBooking.userPhone}</p>
                        </div>
                      </div>
                    </Card>

                    {/* Provider */}
                    <Card className="p-4 border-gray-200">
                      <div className="flex items-center gap-2 mb-3">
                        <Briefcase className="w-5 h-5 text-[#FF6B35]" />
                        <h4 className="font-semibold text-gray-900">Provider</h4>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                          {selectedBooking.providerName.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900">{selectedBooking.providerName}</p>
                          <p className="text-sm text-gray-600">⭐ {selectedBooking.providerRating} Rating</p>
                          <p className="text-sm text-gray-600">{selectedBooking.providerPhone}</p>
                        </div>
                      </div>
                    </Card>
                  </div>

                  {/* Service Details */}
                  <Card className="p-4 border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-3">Service Details</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Service</p>
                        <p className="font-medium text-gray-900">{selectedBooking.service}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Duration</p>
                        <p className="font-medium text-gray-900">{selectedBooking.duration}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Date & Time</p>
                        <p className="font-medium text-gray-900">{selectedBooking.dateTime}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Amount</p>
                        <p className="font-medium text-gray-900">${selectedBooking.amount}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-sm text-gray-600 mb-1">Location</p>
                        <p className="font-medium text-gray-900">{selectedBooking.location}</p>
                      </div>
                    </div>
                  </Card>
                </TabsContent>

                <TabsContent value="timeline" className="space-y-3">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 pb-3 border-b border-gray-200">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Clock className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">Booking Requested</p>
                        <p className="text-xs text-gray-600">2026-03-25 at 9:00 AM</p>
                      </div>
                    </div>
                    {selectedBooking.status !== 'Pending' && (
                      <div className="flex items-start gap-3 pb-3 border-b border-gray-200">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">Booking Confirmed</p>
                          <p className="text-xs text-gray-600">2026-03-25 at 10:30 AM</p>
                        </div>
                      </div>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="notes">
                  <p className="text-gray-600 text-sm">No notes added yet.</p>
                </TabsContent>
              </Tabs>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                {selectedBooking.status === 'Pending' && (
                  <>
                    <Button className="flex-1 bg-green-600 hover:bg-green-700">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Confirm Booking
                    </Button>
                    <Button variant="outline" className="flex-1 border-red-300 text-red-600 hover:bg-red-50">
                      <XCircle className="w-4 h-4 mr-2" />
                      Cancel Booking
                    </Button>
                  </>
                )}
                {selectedBooking.status === 'Confirmed' && (
                  <Button className="flex-1 bg-orange-600 hover:bg-orange-700">
                    Mark as In Progress
                  </Button>
                )}
                {selectedBooking.status === 'In Progress' && (
                  <Button className="flex-1 bg-green-600 hover:bg-green-700">
                    Mark as Complete
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
