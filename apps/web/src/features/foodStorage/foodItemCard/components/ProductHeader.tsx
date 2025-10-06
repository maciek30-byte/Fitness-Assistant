import { ProductItem } from "../../foodStorage.types";

type ProductHeaderProps = {
  name: string;
  status: ProductItem["status"];
};

export const ProductHeader = ({ name }: ProductHeaderProps) => {
  return (
    <div className="flex justify-between items-start mb-4">
      <h3 className="text-lg xl:text-[19px] 2xl:text-xl font-semibold text-gray-900 truncate flex-1 mr-2">{ name }</h3>
      { /*<span className={ `px-3 py-1 rounded-full text-xs font-medium ${statusStyling.color} ${statusStyling.bgColor}` }>{ statusText }</span>*/ }
    </div>
  );
};