import { MacroSummary } from "./macroSummary/MacroSummary";
import { ProductsList } from "./productList/ProductsList";

export const FoodStorage = () => {
  return (
    <div className="h-full flex flex-col gap-2 md:gap-3 lg:gap-4 overflow-hidden">
      <MacroSummary />
      <div className="flex-1 min-h-0 overflow-hidden py-2 md:py-3 lg:py-4">
        <ProductsList />
      </div>
    </div>
  );
};
