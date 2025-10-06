interface MobileNavigationProps {
  navigationItems: any;
  activeTab: any;
  handleTabClick: any;
}

export const MobileNavigationBar = ({ navigationItems, activeTab, handleTabClick }: MobileNavigationProps) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#E5E5E5] shadow-lg z-50">
      <div className="flex items-center justify-around py-2">
        { navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button key={ item.id } onClick={ () => handleTabClick(item.id) } className={ `flex flex-col items-center gap-1 p-3 rounded-xl transition-all duration-300 ${isActive ? "bg-[#4A7C59] text-white transform scale-110" : "text-[#666666] hover:text-[#4A7C59] hover:bg-[#4A7C59]/10"}` }>
              <Icon size={ 20 } className={ isActive ? "text-white" : "text-[#4A7C59]" } />
              <span className={ `text-xs font-medium ${isActive ? "text-white" : "text-[#666666]"}` }>{ item.label }</span>
            </button>
          );
        }) }
      </div>
    </div>
  );
};
