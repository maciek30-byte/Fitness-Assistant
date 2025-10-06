import { X, Package } from "lucide-react";

interface AddModalHeaderProps {
  onClose: () => void;
}
export const AddModalHeader = ({ onClose }: AddModalHeaderProps) => {
  return (
    <div className="flex items-center justify-between p-6 border-b border-[#E5E5E5] bg-gradient-to-r from-[#4A7C59]/10 to-[#87CEEB]/10 rounded-t-3xl">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-[#4A7C59] rounded-xl">
          <Package className="text-white" size={ 24 } />
        </div>
        <div>
          <h2 className="text-xl font-bold text-[#333333]">Add New Item</h2>
          <p className="text-sm text-[#666666]">Add a new food item to your storage</p>
        </div>
      </div>
      <button onClick={ onClose } className="p-2 hover:bg-[#E5E5E5] rounded-xl transition-colors duration-200">
        <X className="text-[#666666]" size={ 20 } />
      </button>
    </div>
  );
};
