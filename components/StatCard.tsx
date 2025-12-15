import React from 'react';

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  color?: 'blue' | 'green' | 'red' | 'purple';
}

export const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  subtitle, 
  icon, 
  trend,
  trendValue,
  color = 'blue' 
}) => {
  
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-emerald-50 text-emerald-600',
    red: 'bg-rose-50 text-rose-600',
    purple: 'bg-purple-50 text-purple-600',
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between hover:shadow-md transition-shadow duration-200">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="text-2xl font-bold text-gray-900 mt-1">{value}</h3>
        </div>
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>
      {(subtitle || trend) && (
        <div className="flex items-center text-sm">
          {trend === 'up' && (
            <span className="text-emerald-600 font-medium flex items-center mr-2">
              ↑ {trendValue}
            </span>
          )}
          {trend === 'down' && (
            <span className="text-rose-600 font-medium flex items-center mr-2">
              ↓ {trendValue}
            </span>
          )}
          <span className="text-gray-400">{subtitle}</span>
        </div>
      )}
    </div>
  );
};
