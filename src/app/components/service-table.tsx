import { useState } from 'react';
import { Star, ChevronUp, ChevronDown } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import { Button } from '../components/ui/button';

interface ServiceCategory {
  id: number;
  category: string;
  providers: number;
  rating: number;
  bookings: number;
  status: 'Active' | 'Inactive' | 'Suspended';
}

const serviceData: ServiceCategory[] = [
  { id: 1, category: 'Cleaners', providers: 156, rating: 4.8, bookings: 2847, status: 'Active' },
  { id: 2, category: 'Plumbers', providers: 89, rating: 4.6, bookings: 1923, status: 'Active' },
  { id: 3, category: 'Electricians', providers: 72, rating: 4.7, bookings: 1645, status: 'Active' },
  { id: 4, category: 'Painters', providers: 64, rating: 4.5, bookings: 1328, status: 'Active' },
  { id: 5, category: 'Handymen', providers: 103, rating: 4.6, bookings: 2156, status: 'Active' },
  { id: 6, category: 'Carpenters', providers: 45, rating: 4.4, bookings: 892, status: 'Active' },
  { id: 7, category: 'Gardeners', providers: 38, rating: 4.3, bookings: 734, status: 'Inactive' },
  { id: 8, category: 'Movers', providers: 52, rating: 4.5, bookings: 1067, status: 'Active' },
];

type SortField = keyof ServiceCategory;
type SortDirection = 'asc' | 'desc';

export function ServiceTable() {
  const [sortField, setSortField] = useState<SortField>('bookings');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const sortedData = [...serviceData].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];
    const modifier = sortDirection === 'asc' ? 1 : -1;
    
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return aValue.localeCompare(bValue) * modifier;
    }
    return ((aValue as number) - (bValue as number)) * modifier;
  });

  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const paginatedData = sortedData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ChevronUp className="w-4 h-4 opacity-30" />;
    return sortDirection === 'asc' ? (
      <ChevronUp className="w-4 h-4" />
    ) : (
      <ChevronDown className="w-4 h-4" />
    );
  };

  const getStatusBadge = (status: ServiceCategory['status']) => {
    const variants: Record<ServiceCategory['status'], string> = {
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
              star <= rating
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300'
            }`}
          />
        ))}
        <span className="ml-1 text-sm font-medium text-gray-700">{rating.toFixed(1)}</span>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Service Categories by Ratings</h3>
      
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-gray-200 hover:bg-transparent">
              <TableHead
                className="cursor-pointer font-semibold text-gray-700"
                onClick={() => handleSort('category')}
              >
                <div className="flex items-center gap-2">
                  Service Category
                  <SortIcon field="category" />
                </div>
              </TableHead>
              <TableHead
                className="cursor-pointer font-semibold text-gray-700"
                onClick={() => handleSort('providers')}
              >
                <div className="flex items-center gap-2">
                  Total Providers
                  <SortIcon field="providers" />
                </div>
              </TableHead>
              <TableHead
                className="cursor-pointer font-semibold text-gray-700"
                onClick={() => handleSort('rating')}
              >
                <div className="flex items-center gap-2">
                  Avg Rating
                  <SortIcon field="rating" />
                </div>
              </TableHead>
              <TableHead
                className="cursor-pointer font-semibold text-gray-700"
                onClick={() => handleSort('bookings')}
              >
                <div className="flex items-center gap-2">
                  Bookings
                  <SortIcon field="bookings" />
                </div>
              </TableHead>
              <TableHead
                className="cursor-pointer font-semibold text-gray-700"
                onClick={() => handleSort('status')}
              >
                <div className="flex items-center gap-2">
                  Status
                  <SortIcon field="status" />
                </div>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.map((service, idx) => (
              <TableRow
                key={service.id}
                className={`border-gray-200 hover:bg-gray-50 transition-colors ${
                  idx % 2 === 1 ? 'bg-gray-50/50' : ''
                }`}
              >
                <TableCell className="font-medium text-gray-900">{service.category}</TableCell>
                <TableCell className="text-gray-700">{service.providers}</TableCell>
                <TableCell>{renderStars(service.rating)}</TableCell>
                <TableCell className="text-gray-700 font-medium">
                  {service.bookings.toLocaleString()}
                </TableCell>
                <TableCell>{getStatusBadge(service.status)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-6">
        <p className="text-sm text-gray-600">
          Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
          {Math.min(currentPage * itemsPerPage, sortedData.length)} of {sortedData.length} entries
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="border-gray-300"
          >
            Previous
          </Button>
          {[...Array(totalPages)].map((_, idx) => (
            <Button
              key={idx}
              variant={currentPage === idx + 1 ? 'default' : 'outline'}
              size="sm"
              onClick={() => setCurrentPage(idx + 1)}
              className={
                currentPage === idx + 1
                  ? 'bg-[#0066CC] hover:bg-[#0052A3]'
                  : 'border-gray-300'
              }
            >
              {idx + 1}
            </Button>
          ))}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="border-gray-300"
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
