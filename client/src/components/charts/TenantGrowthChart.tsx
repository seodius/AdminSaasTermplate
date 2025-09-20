"use client"

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import ChartWrapper from '@/components/ui/chart-wrapper';

const data = [
  { name: 'Jan', tenants: 4 },
  { name: 'Feb', tenants: 3 },
  { name: 'Mar', tenants: 5 },
  { name: 'Apr', tenants: 4 },
  { name: 'May', tenants: 6 },
  { name: 'Jun', tenants: 8 },
];

const TenantGrowthChart: React.FC = () => {
  return (
    <ChartWrapper title="Tenant Growth">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(var(--background))',
              borderColor: 'hsl(var(--border))',
            }}
          />
          <Legend />
          <Bar dataKey="tenants" fill="hsl(var(--primary))" />
        </BarChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
};

export default TenantGrowthChart;
