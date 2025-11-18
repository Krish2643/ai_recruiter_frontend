import { useMemo } from 'react';
import { useQuery } from 'react-query';

import { KeenIcon } from '@/components';
import { fetchProgressActivity, ProgressActivityQueryParams } from '@/api/progress';

interface RecentActivityProps extends ProgressActivityQueryParams {}

const RecentActivity = ({ dateRange = '30', status = 'all', limit = 10 }: RecentActivityProps) => {
  const { data, isLoading } = useQuery({
    queryKey: ['progress-activity', dateRange, status, limit],
    queryFn: () => fetchProgressActivity({ dateRange, status, limit })
  });

  const activities = useMemo(() => data?.activities ?? [], [data]);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'application':
      case 'application_created':
        return 'document';
      case 'interview':
        return 'calendar';
      case 'offer':
        return 'check-circle';
      case 'rejection':
        return 'cross-circle';
      case 'status_change':
        return 'arrows-circle';
      default:
        return 'document';
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'application':
      case 'application_created':
        return 'text-blue-600 bg-blue-50';
      case 'interview':
        return 'text-warning bg-warning-light';
      case 'offer':
        return 'text-green-600 bg-green-50';
      case 'rejection':
        return 'text-red-300 bg-red-50';
      case 'status_change':
        return 'text-purple-600 bg-purple-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusColor = (type: string) => {
    switch (type) {
      case 'interview':
        return 'badge-warning';
      case 'offer':
        return 'badge-success';
      case 'rejection':
        return 'badge-danger';
      case 'status_change':
        return 'badge-info';
      default:
        return 'badge-light';
    }
  };

  if (isLoading && !data) {
    return (
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Recent Activity</h3>
        </div>
        <div className="card-body">
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="h-16 bg-gray-100 rounded animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Recent Activity</h3>
        <button className="btn btn-sm btn-light">
          View All
          <KeenIcon icon="right" className="text-sm" />
        </button>
      </div>
      <div className="card-body p-0">
        <div className="divide-y divide-gray-200">
          {activities.map((activity) => (
            <div key={activity.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-start gap-4">
                {/* Activity Icon */}
                <div className={`p-3 rounded-lg ${getActivityColor(activity.type)}`}>
                  <KeenIcon icon={getActivityIcon(activity.type)} className="text-lg" />
                </div>

                {/* Activity Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="text-sm font-medium text-gray-900 truncate">
                      {activity.jobTitle}
                    </h4>
                    <span className={`badge badge-sm ${getStatusColor(activity.type)}`}>
                      {activity.type.replace(/_/g, ' ')}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-2">
                    {activity.companyName} • {activity.description}
                  </p>
                  
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <KeenIcon icon="calendar" className="text-xs" />
                    <span>{new Date(activity.timestamp).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Load More */}
      <div className="card-footer text-center">
        <button className="btn btn-link">
          Load More Activity
          <KeenIcon icon="arrow-down" className="text-sm" />
        </button>
      </div>
    </div>
  );
};

export { RecentActivity };
