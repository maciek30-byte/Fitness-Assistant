import { Plus } from "lucide-react";
import { FormEvent } from "react";

import { MacroInformation } from "../MacroInfo";
import { ActionButton } from "../../../../../shared/ui/actionButton/ActionButton";
import { useRootStore } from "../../../../../stores/hooks/useRootStore";
import { ProductItem } from "../../../foodStorage.types";
import { BasicInformation } from "../BasicInfo/BasicInformation";

//@TODO find library to rando uuid//

export const formDataToProductItem = (formData: FormData): ProductItem => {
  return {
    id: Math.random().toString(36).substr(2, 10),
    name: formData.get("name") as string,
    status: formData.get("status") as ProductItem["status"],
    nutritionClassificationLabel: formData.get("nutritionClassificationLabel") as ProductItem["nutritionClassificationLabel"],
    novaScale: Number(formData.get("novaScale")),
    grammageAmount: Number(formData.get("grammage")),
    macroPer100g: {
      protein: Number(formData.get("protein")),
      carbs: Number(formData.get("carbs")),
      fat: Number(formData.get("fat")),
      kcal: Number(formData.get("kcal")),
    },
  };
};

type AddProductFormProps = {
  onClose: () => void;
};

export const AddProductForm = ({ onClose }: AddProductFormProps) => {
  const { foodStorageStore } = useRootStore();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const productData = formDataToProductItem(formData);

    foodStorageStore.addItem(productData);
    console.log("123 We are add", productData);
    onClose();
  };

  return (
    <div className="modal-content p-6 max-h-[70vh] overflow-y-auto">
      <form onSubmit={ handleSubmit } className="space-y-6">
        <BasicInformation />
        <MacroInformation />
        <div className="flex gap-3 pt-4 border-t border-[#E5E5E5] justify-between items-center">
          { /*<ActionButton type="button" onClick={ handleReset }  variant="secondary" label="Reset" />*/ }
          <ActionButton type="submit" variant="primary" Icon={ Plus } label="Add Item" />
          <ActionButton type="button" onClick={ onClose } variant="secondary" className="bg-[#E5E5E5] text-[#666666] hover:bg-[#d0d0d0]" label="Cancel" />
        </div>
      </form>
    </div>
  );
};
