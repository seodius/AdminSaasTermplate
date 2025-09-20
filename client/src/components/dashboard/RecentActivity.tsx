import React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const activities = [
  {
    user: { name: 'Olivia Martin', email: 'olivia.martin@email.com', fallback: 'OM' },
    action: 'created a new tenant',
    subject: 'Acme Inc.',
    time: '5m ago',
  },
  {
    user: { name: 'Jackson Lee', email: 'jackson.lee@email.com', fallback: 'JL' },
    action: 'updated subscription for',
    subject: 'Zenith Corp.',
    time: '15m ago',
  },
  {
    user: { name: 'Isabella Nguyen', email: 'isabella.nguyen@email.com', fallback: 'IN' },
    action: 'extended trial for',
    subject: 'Apex Solutions',
    time: '30m ago',
  },
  {
    user: { name: 'William Kim', email: 'will@email.com', fallback: 'WK' },
    action: 'invited a new user to',
    subject: 'Innovate LLC',
    time: '1h ago',
  },
  {
    user: { name: 'Sofia Davis', email: 'sofia.davis@email.com', fallback: 'SD' },
    action: 'cancelled subscription for',
    subject: 'Quantum Reach',
    time: '2h ago',
  },
];

const RecentActivity: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>An overview of recent admin actions.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div key={index} className="flex items-center">
              <Avatar className="h-9 w-9">
                <AvatarImage src={`/avatars/${index + 1}.png`} alt="Avatar" />
                <AvatarFallback>{activity.user.fallback}</AvatarFallback>
              </Avatar>
              <div className="ml-4 space-y-1">
                <p className="text-sm font-medium leading-none">
                  {activity.user.name}{' '}
                  <span className="text-muted-foreground">
                    {activity.action}{' '}
                    <span className="font-semibold text-foreground">{activity.subject}</span>
                  </span>
                </p>
              </div>
              <div className="ml-auto font-medium text-sm text-muted-foreground">{activity.time}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentActivity;
