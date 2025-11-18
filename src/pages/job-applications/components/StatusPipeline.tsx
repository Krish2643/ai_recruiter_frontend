import { useMemo } from 'react';
import { useQuery } from 'react-query';

import { KeenIcon } from '@/components';
import { fetchJobApplications } from '@/api/job-applications';
import { JobApplication } from '@/api/types';

const StatusPipeline = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['job-applications', 'pipeline'],
    queryFn: () =>
      fetchJobApplications({
        status: 'all',
        page: 1,
        limit: 200,
        sortBy: 'date',
        sortOrder: 'desc'
      })
  });

  const applications = data?.applications ?? [];

  const statusColumns = [
    {
      id: 'Applied',
      title: 'Applied',
      color: 'blue',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-700',
      icon: 'document'
    },
    {
      id: 'Interview',
      title: 'Interview',
      color: 'amber',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      textColor: 'text-amber-700',
      icon: 'calendar'
    },
    {
      id: 'Offer',
      title: 'Offer',
      color: 'green',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      textColor: 'text-green-700',
      icon: 'check-circle'
    },
    {
      id: 'Rejected',
      title: 'Rejected',
      color: 'red',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      textColor: 'text-red-700',
      icon: 'cross-circle'
    }
  ];

  const applicationsByStatus = useMemo(() => {
    return statusColumns.reduce<Record<string, JobApplication[]>>((acc, column) => {
      acc[column.id] = applications.filter(app => app.status === column.id);
      return acc;
    }, {});
  }, [applications]);

  if (isLoading && !data) {
    return (
      <div className="card">
        <div className="card-body py-12 text-center">
          <div className="spinner-border text-primary" role="status" />
          <p className="mt-4 text-sm text-gray-600">Loading pipeline...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Pipeline Header */}
      <div className="card">
        <div className="card-body">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium text-gray-900">Application Pipeline</h3>
              <p className="text-sm text-gray-600">Track your job applications through each stage</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <KeenIcon icon="information" className="text-sm" />
              <span>Drag and drop to move applications between stages</span>
            </div>
          </div>
        </div>
      </div>

      {/* Pipeline Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {statusColumns.map((column) => {
          const columnApplications = applicationsByStatus[column.id] ?? [];
          
          return (
            <div key={column.id} className="space-y-4">
              {/* Column Header */}
              <div className={`card ${column.bgColor} ${column.borderColor} border-2`}>
                <div className="card-body py-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${column.bgColor} ${column.textColor}`}>
                      <KeenIcon icon={column.icon} className="text-lg" />
                    </div>
                    <div>
                      <h4 className={`font-medium ${column.textColor}`}>
                        {column.title}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {columnApplications.length} application{columnApplications.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Applications in this column */}
              <div className="space-y-3">
                {columnApplications.length === 0 ? (
                  <div className={`card ${column.bgColor} border-dashed border-2 ${column.borderColor}`}>
                    <div className="card-body text-center py-8">
                      <KeenIcon icon="document" className="text-2xl text-gray-400 mb-2" />
                      <p className="text-sm text-gray-500">No applications</p>
                    </div>
                  </div>
                ) : (
                  columnApplications.map((application) => (
                    <div key={application.id} className="card hover:shadow-md transition-shadow cursor-pointer">
                      <div className="card-body">
                        <div className="space-y-3">
                          {/* Job Title */}
                          <div>
                            <h5 className="font-medium text-gray-900 text-sm">
                              {application.jobTitle}
                            </h5>
                            <p className="text-sm text-gray-600">
                              {application.companyName}
                            </p>
                          </div>

                          {/* Application Date */}
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <KeenIcon icon="calendar" className="text-xs" />
                            <span>
                              Applied {new Date(application.applicationDate).toLocaleDateString()}
                            </span>
                          </div>

                          {/* Notes */}
                          {application.notes && (
                            <div className="text-xs text-gray-600 bg-gray-50 p-2 rounded">
                              {application.notes}
                            </div>
                          )}

                          {/* Status */}
                          <div className="flex items-center justify-end pt-2 border-t border-gray-100">
                            <span
                              className={`badge badge-xs ${
                                column.color === 'blue'
                                  ? 'badge-light'
                                  : column.color === 'amber'
                                    ? 'badge-warning'
                                    : column.color === 'green'
                                      ? 'badge-success'
                                      : 'badge-danger'
                              }`}
                            >
                              {application.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export { StatusPipeline };
