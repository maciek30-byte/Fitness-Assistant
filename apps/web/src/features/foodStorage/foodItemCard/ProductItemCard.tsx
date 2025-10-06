import { useState } from "react";

import { useRootStore } from "../../../stores/hooks/useRootStore";
import { ProductItem } from "../foodStorage.types";
import { ActionButton } from "../../../shared/ui/actionButton/ActionButton";
import { isValidGrabAmount } from "../foodStorage.utils";

import { GrabInput, MacroGrid, NutritionBadge, ProductHeader, ProductInfo } from "./components";

type ProductItemCardProps = ProductItem;

export const ProductItemCard = ({ id, nutritionClassificationLabel, novaScale, name, macroPer100g, status, grammageAmount }: ProductItemCardProps) => {
  const { foodStorageStore } = useRootStore();
  const [showGrabInput, setShowGrabInput] = useState(false);
  const [grabAmount, setGrabAmount] = useState("");

  const handleGrabPortion = () => {
    if (!isValidGrabAmount(grabAmount, grammageAmount)) {
      return;
    }

    foodStorageStore.grabPortion(id, Number(grabAmount));
    setShowGrabInput(false);
    setGrabAmount("");
  };

  const handleUtilise = () => {
    if (!id) {
      console.log("can not utilse");
    }
    foodStorageStore.utiliseItem(id);
  };

  const handleShowGrabInput = () => {
    setShowGrabInput(true);
  };

  const handleCancelGrab = () => {
    setShowGrabInput(false);
    setGrabAmount("");
  };

  return (
    <div className="bg-white rounded-card shadow-card hover:shadow-card-lg transition ease-soft p-6 xl:p-7 2xl:p-8 min-h-[360px] xl:min-h-[380px] 2xl:min-h-[400px] flex flex-col w-full md:w-[280px] lg:w-[320px]">
      <ProductHeader name={ name } status={ status } />
      <NutritionBadge nutritionClassificationLabel={ nutritionClassificationLabel } />
      <ProductInfo novaScale={ novaScale } grammageAmount={ grammageAmount } />
      <MacroGrid macroPer100g={ macroPer100g } grammageAmount={ grammageAmount } />
      <div className="flex flex-col gap-2">
        <div className={ `flex gap-2 ${showGrabInput ? 'hidden' : 'flex'}` }>
          <ActionButton onClick={ handleShowGrabInput } label="Grab Portion" />
          <ActionButton onClick={ handleUtilise } label="Utilise" />
        </div>
        { showGrabInput && (
          <GrabInput
            grabAmount={ grabAmount }
            grammageAmount={ grammageAmount }
            onGrabAmountChange={ setGrabAmount }
            onCancel={ handleCancelGrab }
            onGrab={ handleGrabPortion }
          />
        ) }
      </div>
    </div>
  );
};
