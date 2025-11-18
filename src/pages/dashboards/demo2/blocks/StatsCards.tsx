import clsx from 'clsx';
import { useQuery } from 'react-query';

import { fetchDashboardStats } from '@/api/dashboard';

interface IStatsCardProps {
  title: string;
  value: string | number;
  className?: string;
  valueColor?: 'default' | 'blue' | 'green' | 'red' | 'primary';
}

interface IStatsCardsProps {
  className?: string;
}

const StatsCard = ({ title, value, className, valueColor = 'default' }: IStatsCardProps) => {
  const getValueColorClass = () => {
    switch (valueColor) {
      case 'blue':
        return 'text-blue-600';
      case 'green':
        return 'text-green-600';
      case 'red':
        return 'text-red-600';
      case 'primary':
        return 'text-primary';
      default:
        return 'text-gray-900';
    }
  };

  return (
    <div className={clsx('card border-primary', className)}>
      <div className="card-body p-6">
        <div className="flex flex-col">
          <span className="text-sm font-normal text-gray-600 mb-2">{title}</span>
          <span className={clsx('text-3xl font-bold', getValueColorClass())}>
            {value}
          </span>
        </div>
      </div>
    </div>
  );
};

const StatsCards = ({ className }: IStatsCardsProps) => {
  const { data, isLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: fetchDashboardStats
  });

  if (isLoading && !data) {
    return (
      <div className={clsx('grid grid-cols-1 md:grid-cols-3 gap-6', className)}>
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="card animate-pulse">
            <div className="card-body">
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-3" />
              <div className="h-8 bg-gray-200 rounded w-1/3" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={clsx('grid grid-cols-1 md:grid-cols-3 gap-6', className)}>
      <StatsCard title="Total Applications" value={data?.totalApplications ?? 0} valueColor="default" />
      <StatsCard title="Interviews Scheduled" value={data?.interviewsScheduled ?? 0} valueColor="default" />
      <StatsCard title="Offers Received" value={data?.offersReceived ?? 0} valueColor="primary" />
    </div>
  );
};

export { StatsCards, StatsCard, type IStatsCardsProps, type IStatsCardProps };
