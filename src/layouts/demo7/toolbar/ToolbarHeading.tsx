import { ReactNode } from 'react';
import { useMenus } from '@/providers';
import { useMenuCurrentItem } from '@/components';
import { useLocation } from 'react-router';
import { useAuthContext } from '@/auth';

export interface IToolbarHeadingProps {
  title?: string | ReactNode;
}

const ToolbarHeading = ({ title = '' }: IToolbarHeadingProps) => {
  const { getMenuConfig } = useMenus();
  const { pathname } = useLocation();
  const { currentUser } = useAuthContext();
  const currentMenuItem = useMenuCurrentItem(pathname, getMenuConfig('primary'));

  // Create personalized greeting
  const getUserGreeting = () => {
    if (currentUser) {
      const userName = currentUser.first_name || currentUser.username || 'User';
      const userEmail = currentUser.email || '';
      return {
        greeting: `Hello ${userName}`,
        email: userEmail
      };
    }
    return {
      greeting: 'Hello! Cody Fisher',
      email: ''
    };
  };

  const { greeting, email } = getUserGreeting();

  return (
    <div className="flex flex-col gap-1">
      <h1 className="font-medium text-xl text-gray-900">{title || greeting}</h1>
      {email && <span className="text-sm text-gray-600">{email}</span>}
    </div>
  );
};

export { ToolbarHeading };
