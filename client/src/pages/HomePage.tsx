import React from 'react';
import { Users, Building, Wallet, Activity } from 'lucide-react';
import MetricWidget from '@/components/dashboard/MetricWidget';
import TenantGrowthChart from '@/components/charts/TenantGrowthChart';
import RecentActivity from '@/components/dashboard/RecentActivity';
import { ModeToggle } from '@/components/mode-toggle';

const HomePage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <ModeToggle />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <MetricWidget title="Total Tenants" value="1,234" icon={Building} />
        <MetricWidget title="Active Subscriptions" value="987" icon={Wallet} />
        <MetricWidget title="Total Users" value="4,567" icon={Users} />
        <MetricWidget title="Recent Activity" value="+5 since last hour" icon={Activity} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <TenantGrowthChart />
        <RecentActivity />
      </div>
    </div>
  );
};

export default HomePage;
