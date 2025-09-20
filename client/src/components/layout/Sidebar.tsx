import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Building, Users, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navItems = [
  { to: '/', label: 'Dashboard', Icon: LayoutDashboard },
  { to: '/tenants', label: 'Tenants', Icon: Building },
  { to: '/users', label: 'Users', Icon: Users },
  { to: '/settings', label: 'Settings', Icon: Settings },
];

const Sidebar: React.FC = () => {
  return (
    <aside className="hidden md:flex md:flex-col md:w-64 bg-secondary text-secondary-foreground border-r border-border">
      <div className="p-4 border-b border-border">
        <h2 className="text-xl font-bold text-center">SaaS Co.</h2>
      </div>
      <nav className="flex-1 p-2 space-y-1">
        {navItems.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                "w-full",
                !isActive && "text-muted-foreground"
              )
            }
          >
            {({ isActive }) => (
              <Button
                variant={isActive ? 'secondary' : 'ghost'}
                className="w-full justify-start"
              >
                <Icon className="mr-2 h-4 w-4" />
                {label}
              </Button>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
