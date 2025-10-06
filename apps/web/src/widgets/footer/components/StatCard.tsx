import React from "react";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  iconColor: string;
  value: string | number;
  label: string;
  gradientFrom: string;
  gradientTo: string;
}

const StatCard: React.FC<StatCardProps> = ({
  icon: Icon,
  iconColor,
  value,
  label,
  gradientFrom,
  gradientTo
}) => {
  return (
    <div
      className="rounded-lg p-2 text-center min-w-[40px]"
      style={{
        background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`
      }}
    >
      <div className="flex items-center justify-center mb-1">
        <Icon className={iconColor} size={10} />
      </div>
      <div className="text-sm font-bold text-[#333333]">{value}</div>
      <div className="text-xs text-[#666666] hidden lg:block">{label}</div>
    </div>
  );
};

export { StatCard };