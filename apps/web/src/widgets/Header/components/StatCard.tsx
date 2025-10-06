import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  iconColor: string;
  label: string;
  value: string;
  bgColor: string;
  children?: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({
  icon: Icon,
  iconColor,
  label,
  value,
  bgColor,
  children
}) => {
  return (
    <div className={`${bgColor} rounded-lg p-2 min-w-[100px]`}>
      <div className="flex items-center gap-1 mb-1">
        <Icon className={iconColor} size={12} />
        <span className="text-xs font-medium text-[#666666] hidden lg:inline">{label}</span>
      </div>
      <div className="text-sm font-bold text-[#333333]">{value}</div>
      {children}
    </div>
  );
};

export { StatCard };