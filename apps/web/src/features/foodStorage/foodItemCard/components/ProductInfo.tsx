import { Calendar, Weight } from "lucide-react";

type ProductInfoProps = {
  novaScale: number;
  grammageAmount: number;
};

export const ProductInfo = ({ novaScale, grammageAmount }: ProductInfoProps) => {
  return (
    <div className="flex items-center gap-4 mb-4 text-sm text-ui-text">
      <div className="flex items-center gap-1">
        <Calendar size={ 16 } className="text-[#87CEEB]" />
        <span>Nova Scale: { novaScale }</span>
      </div>
      <div className="flex items-center gap-1">
        <Weight size={ 16 } className="text-[#87CEEB]" />
        <span>{ grammageAmount }g</span>
      </div>
    </div>
  );
};