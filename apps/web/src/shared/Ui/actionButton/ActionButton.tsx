import  { ButtonHTMLAttributes } from "react";
import { LucideIcon } from "lucide-react";

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "destructive";
  Icon?: LucideIcon;
  label: string;
}

export const ActionButton  = ({
  label,
  variant = "primary",
  Icon,
  className,
  ...props
}: ActionButtonProps) => {
  const baseClasses =
    "flex items-center justify-center gap-2 px-6 py-3 rounded-xl transition-all duration-200 font-medium min-w-[140px]";

  const variantClasses = {
    primary:
      "bg-[#4A7C59] text-white hover:bg-[#3a6147] shadow-md hover:shadow-lg",
    secondary:
      "border border-[#E5E5E5] text-[#333333] bg-white hover:bg-gray-100",
    destructive:
      "border border-[#FF7F50] text-[#FF7F50] bg-white hover:bg-[#FF7F50] hover:text-white",
  };

  return (
    <button
      className={ `${baseClasses} ${variantClasses[variant]} ${className || ""}` }
      { ...props }
    >
      { Icon && <Icon size={ 20 } /> }
      { label }
    </button>
  );
};