
import { FormField } from "../FormField";

import { NUTRITION_CLASSIFICATION_OPTIONS, PRODUCT_STATUS_OPTIONS } from "./basicInformation.const";


export const BasicInformation = () => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-[#333333] flex items-center gap-2">
        <div className="w-2 h-2 bg-[#4A7C59] rounded-full"></div>
        Basic Information
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField id="product-name" name="name" label="ProductService Name" type="text" placeholder="Enter product name" required />

        <FormField
          id="product-status"
          name="status"
          label="Status"
          type="select"
          defaultValue="long-term"
          options={ PRODUCT_STATUS_OPTIONS }
        />

        <FormField
          id="nutrition-classification"
          name="nutritionClassificationLabel"
          label="Nutrition Classification"
          type="select"
          defaultValue="high-protein"
          options={ NUTRITION_CLASSIFICATION_OPTIONS }
        />

        <FormField id="nova-scale" name="novaScale" label="NOVA Scale (1-4)" type="number" min={ 1 } max={ 4 } defaultValue={ 1 } />

        <FormField id="gramature" name="grammage" label="Grammage (g)" type="number" min={ 1 } step={ 1 } defaultValue={ 100 } placeholder="Enter weight in grams" required />
      </div>
    </div>
  );
};
