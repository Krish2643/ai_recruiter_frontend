import { useMemo } from 'react';
import { useQuery } from 'react-query';

import { KeenIcon } from '@/components';
import { fetchDocumentStatus } from '@/api/documents';

interface StatusItem {
  type: 'cv' | 'cover-letter' | 'certificates';
  label: string;
  status: 'uploaded' | 'missing';
  count?: number;
  icon: string;
  color: string;
}

const DocumentStatus = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['documents-status'],
    queryFn: fetchDocumentStatus
  });

  const statusItems = useMemo<StatusItem[]>(() => {
    const summary = data ?? {
      cvCount: 0,
      coverLetterCount: 0,
      certificateCount: 0
    };

    return [
      {
        type: 'cv',
        label: 'CV / Resume',
        status: summary.cvCount > 0 ? 'uploaded' : 'missing',
        count: summary.cvCount,
        icon: 'document',
        color: 'text-blue-600 bg-blue-50'
      },
      {
        type: 'cover-letter',
        label: 'Cover Letter',
        status: summary.coverLetterCount > 0 ? 'uploaded' : 'missing',
        count: summary.coverLetterCount,
        icon: 'document',
        color: 'text-green-600 bg-green-50'
      },
      {
        type: 'certificates',
        label: 'Certificates',
        status: summary.certificateCount > 0 ? 'uploaded' : 'missing',
        count: summary.certificateCount,
        icon: 'award',
        color: 'text-warning bg-warning-light'
      }
    ];
  }, [data]);

  if (isLoading) {
    return (
      <div className="card">
        <div className="card-body py-10 text-center">
          <div className="spinner-border text-primary" role="status" />
          <p className="mt-4 text-sm text-gray-500">Loading document status...</p>
        </div>
      </div>
    );
  }

  const getStatusIcon = (status: string) => {
    return status === 'uploaded' ? 'check-circle' : 'cross-circle';
  };

  const getStatusColor = (status: string) => {
    return status === 'uploaded' ? 'text-success' : 'text-danger';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {statusItems.map((item, index) => (
        <div key={index} className="card">
          <div className="card-body">
            <div className="flex items-center gap-4">
              {/* Status Icon */}
              <div className={`p-3 rounded-lg ${item.color}`}>
                <KeenIcon icon={item.icon} className="text-lg" />
              </div>

              {/* Status Info */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-sm font-medium text-gray-900">
                    {item.label}
                  </h4>
                  <KeenIcon 
                    icon={getStatusIcon(item.status)} 
                    className={`text-sm ${getStatusColor(item.status)}`}
                  />
                </div>
                
                <div className="flex items-center gap-2">
                  <span className={`text-xs ${getStatusColor(item.status)}`}>
                    {item.status === 'uploaded' ? 'Uploaded' : 'Missing'}
                  </span>
                  {item.count && (
                    <span className="text-xs text-gray-500">
                      ({item.count} files)
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export { DocumentStatus };
