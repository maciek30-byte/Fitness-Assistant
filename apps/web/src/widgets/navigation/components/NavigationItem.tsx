import { ChevronRight, LucideIcon } from "lucide-react";

interface NavigationItemProps {
  label: string;
  icon: LucideIcon;
  description: string;
  isActive: boolean;
  onTabClick: () => void;
}

const NavigationItem = ({ label, icon: Icon, description, isActive, onTabClick }: NavigationItemProps) => {
  return (
    <button
      onClick={ onTabClick }
      className={
      `cursor-pointer w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group ${isActive ? "bg-[#4A7C59] text-white shadow-lg transform scale-105" : "text-[#333333] hover:bg-[#4A7C59]/10 hover:transform hover:scale-102"}`
    }
    >
      <div className={ `p-2 rounded-xl transition-all duration-300 ${isActive ? "bg-white/20" : "bg-[#4A7C59]/10 group-hover:bg-[#4A7C59]/20"}` }>
        <Icon size={ 20 } className={ isActive ? "text-white" : "text-[#4A7C59]" } />
      </div>

      <div className="flex-1 text-left">
        <div className={ `font-semibold transition-colors duration-300 ${isActive ? "text-white" : "text-[#333333] group-hover:text-[#4A7C59]"}` }>{ label }</div>
        <div className={ `text-sm transition-colors duration-300 ${isActive ? "text-white/80" : "text-[#666666] group-hover:text-[#4A7C59]/80"}` }>{ description }</div>
      </div>

      <ChevronRight size={ 16 } className={ `transition-all duration-300 ${isActive ? "text-white transform rotate-90" : "text-[#666666] group-hover:text-[#4A7C59] group-hover:transform group-hover:translate-x-1"}` } />
    </button>
  );
};

export { NavigationItem };
