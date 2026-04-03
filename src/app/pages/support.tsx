import { useState } from 'react';
import { 
  Search, 
  Filter, 
  Send,
  Paperclip,
  Clock,
  User
} from 'lucide-react';
import { Header } from '../components/header';
import { Sidebar } from '../components/sidebar';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

interface Ticket {
  id: string;
  userName: string;
  subject: string;
  category: string;
  priority: 'Urgent' | 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In Progress' | 'Waiting for Customer' | 'Resolved' | 'Closed';
  created: string;
  lastUpdated: string;
  assignedTo: string;
  messages: {
    from: string;
    role: 'user' | 'admin';
    message: string;
    timestamp: string;
  }[];
}

const mockTickets: Ticket[] = [
  {
    id: 'TKT-001',
    userName: 'John Smith',
    subject: 'Payment not reflecting in account',
    category: 'Payment Issue',
    priority: 'Urgent',
    status: 'Open',
    created: '2026-03-29 10:30 AM',
    lastUpdated: '2 hours ago',
    assignedTo: 'Unassigned',
    messages: [
      {
        from: 'John Smith',
        role: 'user',
        message: 'I made a payment of $150 for booking BKG-001 but it is not reflecting in my account. Please help.',
        timestamp: '2026-03-29 10:30 AM',
      },
    ],
  },
  {
    id: 'TKT-002',
    userName: 'Sarah Johnson',
    subject: 'Cannot find my service provider',
    category: 'Technical',
    priority: 'High',
    status: 'In Progress',
    created: '2026-03-28 3:15 PM',
    lastUpdated: '5 hours ago',
    assignedTo: 'Admin Team',
    messages: [
      {
        from: 'Sarah Johnson',
        role: 'user',
        message: 'The app is not showing my assigned service provider for booking BKG-002.',
        timestamp: '2026-03-28 3:15 PM',
      },
      {
        from: 'Admin Team',
        role: 'admin',
        message: 'We are looking into this issue. Can you please provide more details about when this started happening?',
        timestamp: '2026-03-28 4:00 PM',
      },
    ],
  },
  {
    id: 'TKT-003',
    userName: 'Michael Brown',
    subject: 'Request for new feature',
    category: 'Feature Request',
    priority: 'Medium',
    status: 'Open',
    created: '2026-03-27 11:00 AM',
    lastUpdated: '1 day ago',
    assignedTo: 'Unassigned',
    messages: [
      {
        from: 'Michael Brown',
        role: 'user',
        message: 'It would be great if we could schedule recurring services instead of booking separately each time.',
        timestamp: '2026-03-27 11:00 AM',
      },
    ],
  },
  {
    id: 'TKT-004',
    userName: 'Emily Davis',
    subject: 'Account verification issue',
    category: 'Account Issue',
    priority: 'High',
    status: 'Waiting for Customer',
    created: '2026-03-26 2:00 PM',
    lastUpdated: '2 days ago',
    assignedTo: 'Support Team',
    messages: [
      {
        from: 'Emily Davis',
        role: 'user',
        message: 'My account verification is stuck. I uploaded all documents but status is still pending.',
        timestamp: '2026-03-26 2:00 PM',
      },
      {
        from: 'Support Team',
        role: 'admin',
        message: 'We need you to re-upload your ID document as the current one is not clear enough.',
        timestamp: '2026-03-26 3:30 PM',
      },
    ],
  },
];

export default function SupportPage() {
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [replyMessage, setReplyMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const getPriorityBadge = (priority: Ticket['priority']) => {
    const variants = {
      Urgent: 'bg-red-100 text-red-700 border-red-200',
      High: 'bg-orange-100 text-orange-700 border-orange-200',
      Medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      Low: 'bg-gray-100 text-gray-700 border-gray-200',
    };
    return (
      <Badge className={`${variants[priority]} font-medium`} variant="outline">
        {priority}
      </Badge>
    );
  };

  const getStatusBadge = (status: Ticket['status']) => {
    const variants: Record<Ticket['status'], string> = {
      Open: 'bg-blue-100 text-blue-700 border-blue-200',
      'In Progress': 'bg-purple-100 text-purple-700 border-purple-200',
      'Waiting for Customer': 'bg-yellow-100 text-yellow-700 border-yellow-200',
      Resolved: 'bg-green-100 text-green-700 border-green-200',
      Closed: 'bg-gray-100 text-gray-700 border-gray-200',
    };
    return (
      <Badge className={`${variants[status]} font-medium`} variant="outline">
        {status}
      </Badge>
    );
  };

  const getStatusCount = (status: Ticket['status']) => {
    return mockTickets.filter(t => t.status === status).length;
  };

  const urgentCount = mockTickets.filter(t => t.priority === 'Urgent' && t.status === 'Open').length;

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <Header />
      
      <div className="flex">
        <Sidebar activePath="/support" />
        
        <main className="flex-1 p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold text-gray-900">Support Tickets</h2>
              <Badge className="bg-orange-600 text-white text-lg px-4 py-1">
                {getStatusCount('Open')} Open Tickets
                {urgentCount > 0 && ` (${urgentCount} Urgent)`}
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Side - Tickets List */}
            <div className="lg:col-span-1 space-y-4">
              <Card className="p-4 bg-white border-gray-200">
                {/* Search */}
                <div className="mb-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search by ticket ID or user..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 h-9 text-sm border-gray-300"
                    />
                  </div>
                </div>

                {/* Filters Toggle */}
                <Button
                  variant="outline"
                  className="w-full mb-4 border-gray-300"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>

                {showFilters && (
                  <div className="space-y-3 mb-4 p-3 bg-gray-50 rounded-lg">
                    <div>
                      <label className="text-xs font-medium text-gray-700 mb-1 block">Priority</label>
                      <Select>
                        <SelectTrigger className="h-9 text-sm border-gray-300">
                          <SelectValue placeholder="All" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All</SelectItem>
                          <SelectItem value="urgent">Urgent</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="low">Low</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700 mb-1 block">Category</label>
                      <Select>
                        <SelectTrigger className="h-9 text-sm border-gray-300">
                          <SelectValue placeholder="All" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All</SelectItem>
                          <SelectItem value="bug">Bug</SelectItem>
                          <SelectItem value="payment">Payment Issue</SelectItem>
                          <SelectItem value="feature">Feature Request</SelectItem>
                          <SelectItem value="account">Account Issue</SelectItem>
                          <SelectItem value="technical">Technical</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}

                {/* Status Tabs */}
                <Tabs defaultValue="open">
                  <TabsList className="grid w-full grid-cols-3 mb-4">
                    <TabsTrigger value="open" className="text-xs">
                      Open ({getStatusCount('Open')})
                    </TabsTrigger>
                    <TabsTrigger value="progress" className="text-xs">
                      In Progress ({getStatusCount('In Progress')})
                    </TabsTrigger>
                    <TabsTrigger value="resolved" className="text-xs">
                      Resolved ({getStatusCount('Resolved')})
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="open" className="space-y-3 mt-0">
                    {mockTickets
                      .filter(t => t.status === 'Open' || t.status === 'Waiting for Customer')
                      .map((ticket) => (
                        <Card
                          key={ticket.id}
                          className={`p-4 cursor-pointer transition-all border-2 ${
                            selectedTicket?.id === ticket.id
                              ? 'border-[#0066CC] bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                          onClick={() => setSelectedTicket(ticket)}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-semibold text-gray-900 text-sm">{ticket.id}</span>
                                {ticket.priority === 'Urgent' && (
                                  <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                                )}
                              </div>
                              <p className="text-sm font-medium text-gray-900 line-clamp-2">{ticket.subject}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                            <User className="w-3 h-3" />
                            <span>{ticket.userName}</span>
                          </div>

                          <div className="flex items-center gap-2 mb-2">
                            {getPriorityBadge(ticket.priority)}
                            <Badge variant="outline" className="text-xs border-gray-200 bg-gray-50">
                              {ticket.category}
                            </Badge>
                          </div>

                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>{ticket.lastUpdated}</span>
                            </div>
                            {ticket.assignedTo === 'Unassigned' && (
                              <Badge variant="outline" className="text-xs border-orange-200 bg-orange-50 text-orange-700">
                                Unassigned
                              </Badge>
                            )}
                          </div>
                        </Card>
                      ))}
                  </TabsContent>

                  <TabsContent value="progress" className="space-y-3 mt-0">
                    {mockTickets
                      .filter(t => t.status === 'In Progress')
                      .map((ticket) => (
                        <Card
                          key={ticket.id}
                          className={`p-4 cursor-pointer transition-all border-2 ${
                            selectedTicket?.id === ticket.id
                              ? 'border-[#0066CC] bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                          onClick={() => setSelectedTicket(ticket)}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <span className="font-semibold text-gray-900 text-sm block mb-1">{ticket.id}</span>
                              <p className="text-sm font-medium text-gray-900">{ticket.subject}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 mb-2">
                            {getPriorityBadge(ticket.priority)}
                          </div>
                          <p className="text-xs text-gray-500">{ticket.lastUpdated}</p>
                        </Card>
                      ))}
                  </TabsContent>

                  <TabsContent value="resolved" className="space-y-3 mt-0">
                    <p className="text-sm text-gray-500 text-center py-8">No resolved tickets</p>
                  </TabsContent>
                </Tabs>
              </Card>
            </div>

            {/* Right Side - Ticket Details */}
            <div className="lg:col-span-2 space-y-4">
              {selectedTicket ? (
                <>
                  {/* Ticket Header */}
                  <Card className="p-6 bg-white border-gray-200">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{selectedTicket.subject}</h3>
                        <p className="text-sm text-gray-600">{selectedTicket.id}</p>
                      </div>
                      <div className="flex gap-2">
                        {getPriorityBadge(selectedTicket.priority)}
                        {getStatusBadge(selectedTicket.status)}
                      </div>
                    </div>

                    {/* User Info */}
                    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#0066CC] to-[#FF6B35] rounded-full flex items-center justify-center text-white font-bold">
                        {selectedTicket.userName.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900">{selectedTicket.userName}</p>
                        <p className="text-sm text-gray-600">Customer</p>
                      </div>
                      <Button variant="outline" size="sm" className="border-gray-300">
                        View Profile
                      </Button>
                    </div>

                    {/* Ticket Metadata */}
                    <div className="grid grid-cols-3 gap-4 mt-4">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Category</p>
                        <p className="font-medium text-gray-900">{selectedTicket.category}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Created</p>
                        <p className="font-medium text-gray-900">{selectedTicket.created}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Assigned To</p>
                        <p className="font-medium text-gray-900">{selectedTicket.assignedTo}</p>
                      </div>
                    </div>
                  </Card>

                  {/* Message Thread */}
                  <Card className="p-6 bg-white border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-4">Conversation</h4>
                    <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                      {selectedTicket.messages.map((msg, idx) => (
                        <div
                          key={idx}
                          className={`flex gap-3 ${msg.role === 'admin' ? 'flex-row-reverse' : ''}`}
                        >
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-medium ${
                            msg.role === 'admin'
                              ? 'bg-gradient-to-br from-green-500 to-blue-500'
                              : 'bg-gradient-to-br from-[#0066CC] to-[#FF6B35]'
                          }`}>
                            {msg.from.charAt(0)}
                          </div>
                          <div className={`flex-1 ${msg.role === 'admin' ? 'text-right' : ''}`}>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold text-sm text-gray-900">{msg.from}</span>
                              <span className="text-xs text-gray-500">{msg.timestamp}</span>
                            </div>
                            <div className={`p-4 rounded-lg ${
                              msg.role === 'admin'
                                ? 'bg-blue-50 border border-blue-200'
                                : 'bg-gray-50 border border-gray-200'
                            }`}>
                              <p className="text-sm text-gray-900">{msg.message}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Reply Section */}
                    <div className="border-t border-gray-200 pt-4">
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Reply to Ticket</label>
                      <Textarea
                        placeholder="Type your message here..."
                        value={replyMessage}
                        onChange={(e) => setReplyMessage(e.target.value)}
                        className="mb-3 border-gray-300"
                        rows={4}
                      />
                      <div className="flex items-center gap-3">
                        <Button className="bg-[#0066CC] hover:bg-[#0052A3]">
                          <Send className="w-4 h-4 mr-2" />
                          Send Reply
                        </Button>
                        <Button variant="outline" className="border-gray-300">
                          <Paperclip className="w-4 h-4 mr-2" />
                          Attach File
                        </Button>
                      </div>
                    </div>
                  </Card>

                  {/* Actions Panel */}
                  <Card className="p-6 bg-white border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-4">Actions</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Change Status</label>
                        <Select defaultValue={selectedTicket.status}>
                          <SelectTrigger className="border-gray-300">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Open">Open</SelectItem>
                            <SelectItem value="In Progress">In Progress</SelectItem>
                            <SelectItem value="Waiting for Customer">Waiting for Customer</SelectItem>
                            <SelectItem value="Resolved">Resolved</SelectItem>
                            <SelectItem value="Closed">Closed</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Change Priority</label>
                        <Select defaultValue={selectedTicket.priority}>
                          <SelectTrigger className="border-gray-300">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Urgent">Urgent</SelectItem>
                            <SelectItem value="High">High</SelectItem>
                            <SelectItem value="Medium">Medium</SelectItem>
                            <SelectItem value="Low">Low</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Assign To</label>
                        <Select defaultValue={selectedTicket.assignedTo}>
                          <SelectTrigger className="border-gray-300">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Unassigned">Unassigned</SelectItem>
                            <SelectItem value="Admin Team">Admin Team</SelectItem>
                            <SelectItem value="Support Team">Support Team</SelectItem>
                            <SelectItem value="Technical Team">Technical Team</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <Button variant="outline" className="w-full border-red-300 text-red-600 hover:bg-red-50 mt-4">
                        Close Ticket
                      </Button>
                    </div>
                  </Card>
                </>
              ) : (
                <Card className="p-12 bg-white border-gray-200">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🎫</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Select a Ticket
                    </h3>
                    <p className="text-gray-600">
                      Choose a ticket from the list to view details and respond
                    </p>
                  </div>
                </Card>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
