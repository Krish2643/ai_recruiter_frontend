import { useMemo } from 'react';
import { useQuery } from 'react-query';

import { KeenIcon } from '@/components';
import { fetchProgressCharts, ProgressQueryParams } from '@/api/progress';

interface ProgressChartsProps extends ProgressQueryParams {}

const colors = ['#3B82F6', '#FFE434', '#10B981', '#F87171', '#A78BFA'];

const ProgressCharts = ({ dateRange = '30', status = 'all' }: ProgressChartsProps) => {
  const { data, isLoading } = useQuery({
    queryKey: ['progress-charts', dateRange, status],
    queryFn: () => fetchProgressCharts({ dateRange, status })
  });

  const donutData = useMemo(() => {
    if (!data) return [];
    return Object.entries(data.statusDistribution).map(([key, count], index) => ({
      status: key,
      count,
      color: colors[index % colors.length]
    }));
  }, [data]);

  const weeklyData = useMemo(() => {
    if (!data) return [];

    return data.applicationsOverTime.map(entry => ({
      week: new Date(entry.date).toLocaleDateString(),
      applications: entry.count,
      interviews: 0,
      offers: 0
    }));
  }, [data]);

  const DonutChart = () => {
    const total = donutData.reduce((sum, item) => sum + item.count, 0);
    let cumulativePercentage = 0;

    return (
      <div className="relative w-48 h-48 mx-auto">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          {donutData.map((item, index) => {
            const percentage = total === 0 ? 0 : (item.count / total) * 100;
            const startAngle = cumulativePercentage * 3.6;
            const endAngle = (cumulativePercentage + percentage) * 3.6;
            
            const x1 = 50 + 35 * Math.cos((startAngle - 90) * Math.PI / 180);
            const y1 = 50 + 35 * Math.sin((startAngle - 90) * Math.PI / 180);
            const x2 = 50 + 35 * Math.cos((endAngle - 90) * Math.PI / 180);
            const y2 = 50 + 35 * Math.sin((endAngle - 90) * Math.PI / 180);
            
            const largeArcFlag = percentage > 50 ? 1 : 0;
            const pathData = `M 50 50 L ${x1} ${y1} A 35 35 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
            
            cumulativePercentage += percentage;
            
            return (
              <path
                key={index}
                d={pathData}
                fill={item.color}
                className="hover:opacity-80 transition-opacity cursor-pointer"
              />
            );
          })}
        </svg>
      </div>
    );
  };


  if (isLoading && !data) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {Array.from({ length: 2 }).map((_, index) => (
          <div key={index} className="card animate-pulse">
            <div className="card-body">
              <div className="h-5 bg-gray-200 w-1/3 mb-4" />
              <div className="h-40 bg-gray-100 rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Application Distribution Chart */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Application Distribution</h3>
        </div>
        <div className="card-body">
          <div className="flex justify-between items-start mb-4">
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">{donutData.reduce((sum, item) => sum + item.count, 0)}</div>
              <div className="text-sm text-gray-600">Total Applications</div>
            </div>
          </div>
          
          <DonutChart />
          
          {/* Legend */}
          <div className="mt-6 grid grid-cols-2 gap-2">
            {donutData.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-gray-600">
                  {item.status}: {item.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weekly Progress Chart */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Weekly Progress</h3>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <KeenIcon icon="calendar" className="text-sm" />
            <span>Last 4 weeks</span>
          </div>
        </div>
        <div className="card-body">
          <div className="space-y-4">
            {weeklyData.map((week, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">{week.week}</span>
                  <div className="flex gap-4 text-xs text-gray-600">
                    <span className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      Applications: {week.applications}
                    </span>
                    <span className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-warning rounded-full"></div>
                      Interviews: {week.interviews}
                    </span>
                    <span className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      Offers: {week.offers}
                    </span>
                  </div>
                </div>
                <div className="flex gap-1 h-4">
                  <div 
                    className="bg-primary rounded-l"
                    style={{ width: `${(week.applications / 10) * 100}%` }}
                    title={`Applications: ${week.applications}`}
                  />
                  <div 
                    className="bg-warning"
                    style={{ width: `${(week.interviews / 10) * 100}%` }}
                    title={`Interviews: ${week.interviews}`}
                  />
                  <div 
                    className="bg-green-500 rounded-r"
                    style={{ width: `${(week.offers / 10) * 100}%` }}
                    title={`Offers: ${week.offers}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export { ProgressCharts };
