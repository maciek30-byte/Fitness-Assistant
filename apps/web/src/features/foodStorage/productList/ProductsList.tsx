import { observer } from "mobx-react-lite";

import { ProductItemCard } from "../foodItemCard/ProductItemCard";
import { useRootStore } from "../../../stores/hooks/useRootStore";

export const ProductsList = observer(() => {
  const {
    foodStorageStore: { filteredList },
  } = useRootStore();

  if (!filteredList || filteredList.length === 0) {
    return <p>No products in storage</p>;
  }
  return (
    <div className="flex flex-col h-full">
      <h2 className="text-xl font-extrabold text-center py-2 md:py-2.5 lg:py-3 flex-shrink-0">Products in Storage</h2>
      <div className="flex flex-wrap justify-center gap-2 md:gap-3 lg:gap-4 overflow-y-auto py-2 md:py-2.5 lg:py-3 flex-1 min-h-0 scroll-smooth">
        { filteredList.map(({ id, nutritionClassificationLabel, name, novaScale, status, macroPer100g, grammageAmount }) => (
          <ProductItemCard key={ id } name={ name } id={ id } macroPer100g={ macroPer100g } novaScale={ novaScale } status={ status } nutritionClassificationLabel={ nutritionClassificationLabel } grammageAmount={ grammageAmount } />
        )) }
      </div>
    </div>
  );
});
