import { Container } from '@/components/container';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuthContext } from '@/auth';
import { useLayout, useMenus } from '@/providers';
import { NavbarMenu } from '@/partials/menu/NavbarMenu';
import { Navbar } from '@/partials/navbar';

const PageNavbar = () => {
  const { currentUser } = useAuthContext();
  const { getMenuConfig } = useMenus();
  const { currentLayout } = useLayout();
  const menuConfig = getMenuConfig('primary');
  const accountMenuConfig = menuConfig?.['3']?.children;
  const displayName =
    (currentUser as any)?.name || currentUser?.fullname || currentUser?.username || 'User';
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .map(part => part[0]?.toUpperCase())
    .join('')
    .slice(0, 2) || 'U';

  if (accountMenuConfig && currentLayout?.name === 'demo1-layout') {
    return (
      <Navbar>
        <Container className="flex flex-wrap items-center justify-between gap-4">
          <NavbarMenu items={accountMenuConfig} />

          {currentUser && (
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-900">
                  {displayName}
                </p>
                <p className="text-xs text-gray-500">{currentUser.email}</p>
              </div>
              <Avatar className="h-10 w-10 border border-gray-200">
                {currentUser.pic ? (
                  <AvatarImage src={currentUser.pic} alt={displayName} />
                ) : (
                  <AvatarFallback className="text-sm font-semibold text-gray-600">
                    {initials || '?'}
                  </AvatarFallback>
                )}
              </Avatar>
            </div>
          )}
        </Container>
      </Navbar>
    );
  } else {
    return <></>;
  }
};

export { PageNavbar };
