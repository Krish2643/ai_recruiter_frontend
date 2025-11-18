import { Fragment } from 'react';
import { Link } from 'react-router-dom';

import { KeenIcon } from '@/components';
import { toAbsoluteUrl } from '@/utils';

interface IOptionsItem {
  title: string;
  icon: string;
  desc: string;
  path: string;
}
interface IOptionsItems extends Array<IOptionsItem> {}

const Options = () => {
  const items: IOptionsItems = [
    {
      title: 'AI Coach',
      icon: 'star',
      desc: 'Get personalized job recommendations and career advice.',
      path: '/ai-assistant'
    },
    {
      title: 'Job Applications',
      icon: 'document',
      desc: 'Manage your job applications and track their status.',
      path: '/job-applications'
    },
    {
      title: 'Upload Documents',
      icon: 'folder-up',
      desc: 'Upload your resume and cover letter for easy application.',
      path: '/documents'
    },
    {
      title: 'Progress Tracker',
      icon: 'chart-line-up',
      desc: 'Monitor your progress towards your career goals.',
      path: '/progress-tracker'
    }
  ];

  const renderItem = (item: IOptionsItem, index: number) => {
    // Define different gradient backgrounds for each card
    const gradients = [
      'bg-gradient-to-br from-blue-100 via-indigo-200 to-purple-200',
      'bg-gradient-to-br from-green-100 via-emerald-200 to-teal-200',
      'bg-gradient-to-br from-orange-100 via-amber-200 to-yellow-200',
      'bg-gradient-to-br from-pink-100 via-rose-200 to-red-200'
    ];

    return (
      <Link
        key={index}
        to={item.path}
        className={`card px-5 lg:px-7.5 h-full ${gradients[index % gradients.length]} hover:shadow-lg transition-all duration-300 cursor-pointer border border-gray-200/30 hover:border-gray-300/50 shadow-sm hover:shadow-md`}
      >
        <div className="flex flex-col gap-4 pt-6">
          <KeenIcon icon={item.icon} className="text-2xl text-gray-600" />

          <div className="flex flex-col gap-2.5 mb-2">
            <h3 className="text-base font-medium leading-none text-gray-900">{item.title}</h3>
            <span className="text-2sm text-gray-800 leading-5">{item.desc}</span>
          </div>
        </div>

       
      </Link>
    );
  };

  return (
    <Fragment>
      <style>
        {`
          .channel-stats-bg {
            background-image: url('${toAbsoluteUrl('/media/images/2600x1600/bg-3.png')}');
          }
          .dark .channel-stats-bg {
            background-image: url('${toAbsoluteUrl('/media/images/2600x1600/bg-3-dark.png')}');
          }
        `}
      </style>

      {items.map((item, index) => {
        return renderItem(item, index);
      })}
    </Fragment>
  );
};

export { Options, type IOptionsItem, type IOptionsItems };
