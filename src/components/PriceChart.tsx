import React from 'react';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { PricePoint } from '../types';

interface PriceChartProps {
  history: PricePoint[];
  currency: string;
}

export default function PriceChart({ history, currency }: PriceChartProps) {
  const data = history.map((point) => ({
    ...point,
    dateLabel: new Date(point.date).toLocaleDateString()
  }));

  return (
    <div className="h-72 w-full rounded-2xl bg-slate-900/60 p-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="dateLabel" tick={{ fill: '#94A3B8', fontSize: 11 }} />
          <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} />
          <Tooltip
            contentStyle={{
              background: '#0F172A',
              border: '1px solid #334155',
              borderRadius: 12,
              color: '#F8FAFC'
            }}
            formatter={(value) => [`${currency} ${Number(value).toFixed(2)}`, 'Price']}
          />
          <Line type="monotone" dataKey="price" stroke="#38BDF8" strokeWidth={3} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
