import { useMemo } from 'react';
import { useQuery } from 'react-query';

import { KeenIcon } from '@/components';
import { fetchProgressKpis, ProgressQueryParams } from '@/api/progress';

interface KPICardProps {
  title: string;
  value: number;
  icon: string;
  color: string;
  bgColor: string;
  textColor: string;
  change?: {
    value: number;
    isPositive: boolean;
  };
}

const KPICard = ({ title, value, icon, color, bgColor, textColor, change }: KPICardProps) => {
  return (
    <div className="card">
      <div className="card-body">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
            <p className={`text-3xl font-bold ${textColor}`}>{value}</p>
            {change && (
              <div className="flex items-center gap-1 mt-2">
                <KeenIcon 
                  icon={change.isPositive ? "arrow-up" : "arrow-down"} 
                  className={`text-sm ${change.isPositive ? "text-success" : "text-danger"}`}
                />
                <span className={`text-sm ${change.isPositive ? "text-success" : "text-danger"}`}>
                  {change.value}% from last month
                </span>
              </div>
            )}
          </div>
          <div className={`p-4 rounded-full ${bgColor}`}>
            <KeenIcon icon={icon} className={`text-2xl ${color}`} />
          </div>
        </div>
      </div>
    </div>
  );
};

interface ProgressKPIsProps extends ProgressQueryParams {}

const ProgressKPIs = ({ dateRange = '30', status = 'all' }: ProgressKPIsProps) => {
  const { data, isLoading } = useQuery({
    queryKey: ['progress-kpis', dateRange, status],
    queryFn: () => fetchProgressKpis({ dateRange, status })
  });

  const kpiData = useMemo(() => {
    if (!data) {
      return [];
    }

    return [
      {
        title: 'Total Applications',
        value: data.totalApplications,
        icon: 'document',
        color: 'text-blue-600',
        bgColor: 'bg-blue-50',
        textColor: 'text-blue-600',
        change: { value: data.totalApplicationsChange, isPositive: data.totalApplicationsChange >= 0 }
      },
      {
        title: 'Interviews Scheduled',
        value: data.interviewsScheduled,
        icon: 'calendar',
        color: 'text-warning',
        bgColor: 'bg-warning-light',
        textColor: 'text-warning',
        change: { value: data.interviewsScheduledChange, isPositive: data.interviewsScheduledChange >= 0 }
      },
      {
        title: 'Offers Received',
        value: data.offersReceived,
        icon: 'check-circle',
        color: 'text-green-600',
        bgColor: 'bg-green-50',
        textColor: 'text-green-600',
        change: { value: data.offersReceivedChange, isPositive: data.offersReceivedChange >= 0 }
      },
      {
        title: 'Rejections',
        value: data.rejections,
        icon: 'cross-circle',
        color: 'text-red-400',
        bgColor: 'bg-red-50',
        textColor: 'text-red-400',
        change: { value: data.rejectionsChange, isPositive: data.rejectionsChange >= 0 }
      }
    ];
  }, [data]);

  if (isLoading && !data) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="card animate-pulse">
            <div className="card-body">
              <div className="h-4 bg-gray-200 rounded w-1/3 mb-3" />
              <div className="h-8 bg-gray-200 rounded w-1/2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {kpiData.map((kpi, index) => (
        <KPICard
          key={index}
          title={kpi.title}
          value={kpi.value}
          icon={kpi.icon}
          color={kpi.color}
          bgColor={kpi.bgColor}
          textColor={kpi.textColor}
          change={kpi.change}
        />
      ))}
    </div>
  );
};

export { ProgressKPIs };
