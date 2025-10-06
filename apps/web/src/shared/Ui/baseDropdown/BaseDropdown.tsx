import React from "react";

type Option = {
  value: string;
  label: string;
};

type SelectFilterProps = {
  label: string;
  id: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: Option[];
  focusRingColor?: string;
  hoverBorderColor?: string;
};

const BaseDropdown: React.FC<SelectFilterProps> = ({
  label,
  id,
  value,
  onChange,
  options,
  focusRingColor = "focus:ring-[#4A7C59]",
  hoverBorderColor = "hover:border-[#4A7C59]",
}) => {
  return (
    <div className="space-y-2">
      <label htmlFor={ id } className="block text-sm font-medium text-[#666666]">
        { label }
      </label>
      <div className="relative">
        <select
          id={ id }
          value={ value }
          onChange={ onChange }
          className={ `w-full px-4 py-3 border border-[#E5E5E5] rounded-xl focus:outline-none focus:ring-2 ${focusRingColor} focus:border-transparent bg-white appearance-none cursor-pointer transition-all duration-200 ${hoverBorderColor}` }
        >
          { options.map((option) => (
            <option key={ option.value } value={ option.value }>
              { option.label }
            </option>
          )) }
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <svg
            className="w-4 h-4 text-[#666666]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={ 2 }
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export { BaseDropdown };
