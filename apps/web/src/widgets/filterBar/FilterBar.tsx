import { useState } from "react";
import { Filter, Plus, X } from "lucide-react";
import { observer } from "mobx-react-lite";



import { useRootStore } from "../../stores/hooks/useRootStore";
import { BaseDropdown } from "../../shared/ui/baseDropdown/BaseDropdown";
import { FilterOptions } from "../../features/foodStorage/foodStorage.types";
import { ActionButton } from "../../shared/ui/actionButton/ActionButton";

import { categoryOptions } from "./filterBar.const";
import { AddProductModal } from "../../features/foodStorage/addProductModal/AddProductModal";

export const FilterBar = observer(() => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { foodStorageStore } = useRootStore();

  const handleClearFilters = () => {
    foodStorageStore.clearFilters();
  };

  const handleAddItem = () => {
    setIsModalOpen(true);
  };

  return (
    <>
      <div className="w-full shadow-md px-4 pb-6 mt-60">
        <div className="flex flex-col gap-4 pb-1">
          <div className="flex items-center gap-2">
            <Filter className="text-[#4A7C59]" size={ 20 } />
            <h3 className="text-lg font-semibold text-[#333333]">Filter & Sort</h3>
          </div>

          <div className="space-y-3">
            <BaseDropdown label="Category" id="categoryFilter" value={ foodStorageStore.filterOptions } options={ categoryOptions } onChange={ (e) => (foodStorageStore.filterOptions = e.target.value as FilterOptions) } />
          </div>

          <div className="flex flex-col gap-2">
            { foodStorageStore.hasActiveFilters && (
              <ActionButton variant="destructive" Icon={ X } onClick={ handleClearFilters } className="px-4 py-2 text-sm" label="Clear Filters" />
            ) }

            <ActionButton Icon={ Plus } onClick={ handleAddItem } className="px-4 py-2 text-sm" label="Add Item" />
          </div>
        </div>
      </div>

      <AddProductModal isOpen={ isModalOpen } onClose={ () => setIsModalOpen(false) } />
    </>
  );
});
