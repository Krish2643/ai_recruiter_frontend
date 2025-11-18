import { KeenIcon } from '@/components';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';

interface ProgressFiltersProps {
  dateRange: string;
  onDateRangeChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  onRefresh?: () => void;
}

const ProgressFilters = ({
  dateRange,
  onDateRangeChange,
  statusFilter,
  onStatusFilterChange,
  onRefresh
}: ProgressFiltersProps) => {
  return (
    <div className="card">
      <div className="card-body">
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          {/* Date Range Filter */}
          <div className="flex items-center gap-2">
            <KeenIcon icon="calendar" className="text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Time Period:</span>
            <Select value={dateRange} onValueChange={onDateRangeChange}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">Last 7 Days</SelectItem>
                <SelectItem value="30">Last 30 Days</SelectItem>
                <SelectItem value="90">Last 90 Days</SelectItem>
                <SelectItem value="365">Last Year</SelectItem>
                <SelectItem value="all">All Time</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <KeenIcon icon="filter" className="text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Status:</span>
            <Select value={statusFilter} onValueChange={onStatusFilterChange}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Applied">Applied</SelectItem>
                <SelectItem value="Interview">Interview</SelectItem>
                <SelectItem value="Offer">Offer</SelectItem>
                <SelectItem value="Rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2 ml-auto">
            <button className="btn btn-sm btn-outline" type="button" onClick={onRefresh}>
              <KeenIcon icon="arrow-circle-left" className="text-sm" />
              Refresh
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export { ProgressFilters };
