import { X } from "lucide-react";

import { isValidGrabAmount } from "../../foodStorage.utils";
import { ActionButton } from "../../../../shared/ui/actionButton/ActionButton";

type GrabInputProps = {
  grabAmount: string;
  grammageAmount: number;
  onGrabAmountChange: (amount: string) => void;
  onGrab: () => void;
  onCancel: () => void;
};

export const GrabInput = ({ grabAmount, grammageAmount, onGrabAmountChange, onGrab, onCancel }: GrabInputProps) => {
  const isGrabAmountValid = isValidGrabAmount(grabAmount, grammageAmount);

  return (
    <div className="bg-ui-tileBg rounded-xl p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-900">Grab Amount (g)</span>
        <button
          onClick={ onCancel }
          className="text-gray-500 hover:text-gray-900 transition-colors"
        >
          <X size={ 16 } />
        </button>
      </div>
      <div className="flex gap-2">
        <input
          type="number"
          value={ grabAmount }
          onChange={ (e) => onGrabAmountChange(e.target.value) }
          placeholder="Enter amount"
          max={ grammageAmount }
          min="1"
          className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-sky focus:border-transparent text-sm"
        />
        <ActionButton
          onClick={ onGrab }
          disabled={ !isGrabAmountValid }
          className="h-btn xl:h-12 min-w-0 px-4 text-sm"
          label="Grab"
        />
      </div>
      <div className="text-xs text-gray-500 mt-1">Available: { grammageAmount }g</div>
    </div>
  );
};