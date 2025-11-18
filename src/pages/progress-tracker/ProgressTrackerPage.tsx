import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQueryClient } from 'react-query';

import { KeenIcon, Container } from '@/components';
import { ProgressKPIs } from './components/ProgressKPIs';
import { ProgressCharts } from './components/ProgressCharts';
import { RecentActivity } from './components/RecentActivity';
import { ProgressFilters } from './components/ProgressFilters';

const ProgressTrackerPage = () => {
  const [dateRange, setDateRange] = useState('30');
  const [statusFilter, setStatusFilter] = useState('all');
  const queryClient = useQueryClient();

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: ['progress-kpis'] });
    queryClient.invalidateQueries({ queryKey: ['progress-charts'] });
    queryClient.invalidateQueries({ queryKey: ['progress-activity'] });
  };

  return (
    <Container>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Progress Tracker</h1>
          <nav className="flex items-center gap-2 mt-2">
            <Link to="/" className="text-sm text-gray-500 hover:text-primary">
              Home
            </Link>
            <KeenIcon icon="right" className="text-xs text-gray-400" />
            <span className="text-sm text-gray-900">Progress Tracker</span>
          </nav>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Export Button */}
          <button className="btn btn-sm btn-outline">
            <KeenIcon icon="file-down" className="text-sm" />
            Export
          </button>
          
          {/* Add Application Button */}
          <Link to="/job-applications" className="btn btn-primary">
            <KeenIcon icon="plus" className="text-sm" />
            Add Application
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6">
        <ProgressFilters
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          onRefresh={handleRefresh}
        />
      </div>

      {/* KPI Summary Cards */}
      <div className="mb-8">
        <ProgressKPIs dateRange={dateRange} status={statusFilter} />
      </div>

      {/* Charts and Visualizations */}
      <div className="mb-8">
        <ProgressCharts dateRange={dateRange} status={statusFilter} />
      </div>

      {/* Recent Activity */}
      <div className="mb-8">
        <RecentActivity dateRange={dateRange} status={statusFilter} limit={10} />
      </div>
    </Container>
  );
};

export { ProgressTrackerPage };
