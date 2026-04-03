import { useState } from 'react';
import { 
  Search, 
  ZoomIn,
  ZoomOut,
  RotateCw,
  Maximize,
  CheckCircle,
  XCircle,
  AlertCircle,
  Clock
} from 'lucide-react';
import { Header } from '../components/header';
import { Sidebar } from '../components/sidebar';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Textarea } from '../components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';

interface Document {
  id: string;
  providerName: string;
  documentType: string;
  uploadDate: string;
  deadline: string;
  priority: 'Urgent' | 'Normal' | 'Low';
  status: 'Pending' | 'Approved' | 'Rejected';
  quality: 'Good' | 'Poor';
}

const mockDocuments: Document[] = [
  {
    id: 'DOC-001',
    providerName: 'Robert Martinez',
    documentType: 'ID Document',
    uploadDate: '2026-03-25',
    deadline: '2026-03-30',
    priority: 'Urgent',
    status: 'Pending',
    quality: 'Good',
  },
  {
    id: 'DOC-002',
    providerName: 'Jennifer Lee',
    documentType: 'License Certificate',
    uploadDate: '2026-03-26',
    deadline: '2026-04-01',
    priority: 'Normal',
    status: 'Pending',
    quality: 'Good',
  },
  {
    id: 'DOC-003',
    providerName: 'James Anderson',
    documentType: 'Insurance',
    uploadDate: '2026-03-24',
    deadline: '2026-03-29',
    priority: 'Urgent',
    status: 'Pending',
    quality: 'Poor',
  },
];

export default function DocumentVerificationPage() {
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [notes, setNotes] = useState('');

  const pendingCount = mockDocuments.filter(d => d.status === 'Pending').length;

  const getPriorityBadge = (priority: Document['priority']) => {
    const variants = {
      Urgent: 'bg-red-100 text-red-700 border-red-200',
      Normal: 'bg-blue-100 text-blue-700 border-blue-200',
      Low: 'bg-gray-100 text-gray-700 border-gray-200',
    };
    return (
      <Badge className={`${variants[priority]} font-medium`} variant="outline">
        {priority}
      </Badge>
    );
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <Header />
      
      <div className="flex">
        <Sidebar activePath="/verification" />
        
        <main className="flex-1 p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold text-gray-900">Document Verification</h2>
              <Badge className="bg-orange-600 text-white text-lg px-4 py-1">
                {pendingCount} Pending Documents
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Side - Document Queue */}
            <div className="lg:col-span-1 space-y-4">
              <Card className="p-4 bg-white border-gray-200">
                <Tabs defaultValue="pending">
                  <TabsList className="grid w-full grid-cols-3 mb-4">
                    <TabsTrigger value="pending" className="text-xs">
                      Pending ({pendingCount})
                    </TabsTrigger>
                    <TabsTrigger value="approved" className="text-xs">Approved</TabsTrigger>
                    <TabsTrigger value="rejected" className="text-xs">Rejected</TabsTrigger>
                  </TabsList>

                  <div className="mb-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        placeholder="Search documents..."
                        className="pl-9 h-9 text-sm border-gray-300"
                      />
                    </div>
                  </div>

                  <TabsContent value="pending" className="space-y-3 mt-0">
                    {mockDocuments.filter(d => d.status === 'Pending').map((doc) => (
                      <Card
                        key={doc.id}
                        className={`p-4 cursor-pointer transition-all border-2 ${
                          selectedDoc?.id === doc.id
                            ? 'border-[#0066CC] bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => setSelectedDoc(doc)}
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-[#0066CC] to-[#FF6B35] rounded-full flex items-center justify-center text-white font-medium text-sm">
                            {doc.providerName.charAt(0)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-gray-900 text-sm truncate">
                              {doc.providerName}
                            </p>
                            <p className="text-xs text-gray-600">{doc.documentType}</p>
                            <div className="flex items-center gap-2 mt-2">
                              {getPriorityBadge(doc.priority)}
                              <Badge
                                variant="outline"
                                className={`text-xs ${
                                  doc.quality === 'Good'
                                    ? 'border-green-200 bg-green-50 text-green-700'
                                    : 'border-red-200 bg-red-50 text-red-700'
                                }`}
                              >
                                {doc.quality}
                              </Badge>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">
                              <Clock className="w-3 h-3 inline mr-1" />
                              Due: {doc.deadline}
                            </p>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </TabsContent>

                  <TabsContent value="approved">
                    <p className="text-sm text-gray-500 text-center py-8">No approved documents</p>
                  </TabsContent>

                  <TabsContent value="rejected">
                    <p className="text-sm text-gray-500 text-center py-8">No rejected documents</p>
                  </TabsContent>
                </Tabs>
              </Card>
            </div>

            {/* Right Side - Document Preview and Actions */}
            <div className="lg:col-span-2 space-y-4">
              {selectedDoc ? (
                <>
                  {/* Document Preview */}
                  <Card className="p-6 bg-white border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">Document Preview</h3>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="border-gray-300">
                          <ZoomIn className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="border-gray-300">
                          <ZoomOut className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="border-gray-300">
                          <RotateCw className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="border-gray-300">
                          <Maximize className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    
                    {/* Placeholder for document image */}
                    <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center border-2 border-dashed border-gray-300">
                      <div className="text-center">
                        <div className="text-6xl mb-4">📄</div>
                        <p className="text-gray-600">Document Preview</p>
                        <p className="text-sm text-gray-500">{selectedDoc.documentType}</p>
                      </div>
                    </div>
                  </Card>

                  {/* Document Details */}
                  <Card className="p-6 bg-white border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Document Details</h3>
                    
                    <div className="space-y-4">
                      {/* Provider Info */}
                      <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#0066CC] to-[#FF6B35] rounded-full flex items-center justify-center text-white font-bold">
                          {selectedDoc.providerName.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{selectedDoc.providerName}</p>
                          <p className="text-sm text-gray-600">Service Provider</p>
                        </div>
                      </div>

                      {/* Details Grid */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Document Type</p>
                          <p className="font-medium text-gray-900">{selectedDoc.documentType}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Upload Date</p>
                          <p className="font-medium text-gray-900">{selectedDoc.uploadDate}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Deadline</p>
                          <p className="font-medium text-gray-900">{selectedDoc.deadline}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Priority</p>
                          {getPriorityBadge(selectedDoc.priority)}
                        </div>
                      </div>

                      {/* Quality Assessment */}
                      <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                        <p className="font-semibold text-gray-900 mb-3">Quality Assessment</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Image Clarity:</span>
                          <Badge className="bg-green-100 text-green-700 border-green-200">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Good
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">All Fields Visible:</span>
                          <Badge className="bg-green-100 text-green-700 border-green-200">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Yes
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Document Valid:</span>
                          <Badge className="bg-green-100 text-green-700 border-green-200">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Yes
                          </Badge>
                        </div>
                      </div>

                      {/* Notes */}
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">
                          Verification Notes (Optional)
                        </label>
                        <Textarea
                          placeholder="Add any notes about this document..."
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          className="border-gray-300"
                          rows={3}
                        />
                      </div>

                      {/* Rejection Reason (if needed) */}
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">
                          Rejection Reason
                        </label>
                        <Select value={rejectionReason} onValueChange={setRejectionReason}>
                          <SelectTrigger className="border-gray-300">
                            <SelectValue placeholder="Select reason if rejecting..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="quality">Image quality too poor</SelectItem>
                            <SelectItem value="expired">Document expired</SelectItem>
                            <SelectItem value="invalid">Invalid document</SelectItem>
                            <SelectItem value="incomplete">Incomplete information</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </Card>

                  {/* Action Buttons */}
                  <Card className="p-4 bg-white border-gray-200">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <Button className="bg-green-600 hover:bg-green-700">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve
                      </Button>
                      <Button variant="outline" className="border-red-300 text-red-600 hover:bg-red-50">
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject
                      </Button>
                      <Button variant="outline" className="border-orange-300 text-orange-600 hover:bg-orange-50">
                        <AlertCircle className="w-4 h-4 mr-2" />
                        Request Re-upload
                      </Button>
                      <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
                        🚨 Report Fraud
                      </Button>
                    </div>
                  </Card>

                  {/* History */}
                  <Card className="p-6 bg-white border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Verification History</h3>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3 pb-3 border-b border-gray-200">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <Clock className="w-4 h-4 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">Document Uploaded</p>
                          <p className="text-xs text-gray-600">{selectedDoc.uploadDate} at 10:30 AM</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                          <AlertCircle className="w-4 h-4 text-yellow-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">Under Review</p>
                          <p className="text-xs text-gray-600">Currently being reviewed</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </>
              ) : (
                <Card className="p-12 bg-white border-gray-200">
                  <div className="text-center">
                    <div className="text-6xl mb-4">📋</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Select a Document to Review
                    </h3>
                    <p className="text-gray-600">
                      Choose a document from the queue to start the verification process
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
