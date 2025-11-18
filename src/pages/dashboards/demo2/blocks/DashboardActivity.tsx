import { Fragment } from 'react';
import { toAbsoluteUrl } from '@/utils';
import {
  ActivitiesAnniversary,
  ActivitiesBloggingConference,
  ActivitiesDesignerWelcome,
  ActivitiesFollowersMilestone,
  ActivitiesInterview,
  ActivitiesNewArticle,
  ActivitiesNewTeam,
  ActivitiesPhotographyWorkshop,
  ActivitiesProductWebinar,
  ActivitiesProjectStatus,
  ActivitiesUpcomingContent,
  ActivitiesVirtualTeam
} from '@/partials/activities/items';

interface IDashboardActivityProps {
  className?: string;
}

const DashboardActivity = ({ className }: IDashboardActivityProps) => {
  return (
    <div className={`card ${className || ''}`}>
      <div className="card-header">
        <h3 className="card-title">Recent Activity</h3>
        <div className="flex items-center gap-2">
          <label className="switch">
            <input className="order-2" type="checkbox" value="1" name="check" defaultChecked />
            <span className="switch-label">
              Auto refresh:&nbsp;
              <span className="switch-on:hidden">Off</span>
              <span className="hidden switch-on:inline">On</span>
            </span>
          </label>
        </div>
      </div>
      <div className="card-body">
        <ActivitiesNewArticle />
        <ActivitiesInterview />
        <ActivitiesPhotographyWorkshop />
        <ActivitiesUpcomingContent />
        <ActivitiesProductWebinar />
        <ActivitiesFollowersMilestone />
        <ActivitiesProjectStatus />
        <ActivitiesBloggingConference
          image={
            <Fragment>
              <img
                src={toAbsoluteUrl(`/media/illustrations/3.svg`)}
                className="dark:hidden max-h-[160px]"
                alt=""
              />
              <img
                src={toAbsoluteUrl(`/media/illustrations/3-dark.svg`)}
                className="light:hidden max-h-[160px]"
                alt=""
              />
            </Fragment>
          }
        />
        <ActivitiesDesignerWelcome />
        <ActivitiesNewTeam />
        <ActivitiesVirtualTeam />
        <ActivitiesAnniversary />
      </div>
      <div className="card-footer justify-center">
        <a href="#" className="btn btn-link">
          View All Activity
        </a>
      </div>
    </div>
  );
};

export { DashboardActivity, type IDashboardActivityProps };
