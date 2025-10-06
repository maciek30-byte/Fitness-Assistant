import { MacroSummary } from "../features/foodStorage/macroSummary/MacroSummary";
import { ProductsList } from "../features/foodStorage/productList/ProductsList";
import { FeatureErrorBoundary } from "../shared/errorBoundary";

const FoodStoragePage = () => {
  return (
    <div className="h-full flex flex-col gap-2 md:gap-3 lg:gap-4 overflow-hidden">
      <FeatureErrorBoundary featureName="Macro Summary">
        <MacroSummary />
      </FeatureErrorBoundary>
      <div className="flex-1 min-h-0 overflow-hidden py-2 md:py-3 lg:py-4">
        <FeatureErrorBoundary featureName="Products List">
          <ProductsList />
        </FeatureErrorBoundary>
      </div>
    </div>
  );
};

export default FoodStoragePage;

