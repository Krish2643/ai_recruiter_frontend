import { Link, Outlet } from 'react-router-dom';
import { Fragment } from 'react';
import { toAbsoluteUrl } from '@/utils';
import useBodyClasses from '@/hooks/useBodyClasses';
import { BlurredBackground } from '@/components/BlurredBackground';
import { AuthBrandedLayoutProvider } from './AuthBrandedLayoutProvider';

const Layout = () => {
  // Applying body classes to manage the background color in dark mode
  useBodyClasses('dark:bg-coal-500');

  return (
    <Fragment>
      <style>
        {/* {`
          .branded-bg {
            background-image: url('${toAbsoluteUrl('/media/images/2600x1600/1.png')}');
          }
          .dark .branded-bg {
            background-image: url('${toAbsoluteUrl('/media/images/2600x1600/1-dark.png')}');
          }
        `} */}
      </style>
      <BlurredBackground>
      <div className="grid lg:grid-cols-2 grow">
       

        <div className="lg:rounded-xl lg:border lg:border-gray-200 lg:m-5 order-2 lg:order-1 bg-top xxl:bg-center xl:bg-cover bg-no-repeat branded-bg">
          <BlurredBackground>
            <div className="flex flex-col p-8 lg:p-16 gap-4 ">
              <Link to="/">
                <img
                  src={toAbsoluteUrl('/media/app/default-logo.svg')}
                  className="h-[48px] max-w-none"
                  alt=""
                />
              </Link>

              <div className="flex flex-col gap-3">
                {/* <h3 className="text-2xl font-semibold text-gray-900">AI Recruit</h3> */}
                <div className="text-base font-medium text-gray-600">
                  Jobvana is a platform that helps you find the best jobs for you.
                  
                </div>
              </div>
            </div>
          </BlurredBackground>
        </div>

        <div className="flex justify-center items-center p-8 lg:p-10 order-1 lg:order-2">
          <Outlet />
        </div>


      </div>  
      </BlurredBackground>
    </Fragment>
  );
};

// AuthBrandedLayout component that wraps the Layout component with AuthBrandedLayoutProvider
const AuthBrandedLayout = () => (
  <AuthBrandedLayoutProvider>
    <Layout />
  </AuthBrandedLayoutProvider>
);

export { AuthBrandedLayout };
