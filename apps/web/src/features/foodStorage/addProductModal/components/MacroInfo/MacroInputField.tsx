interface MacroInputFieldProps {
  name: string;
  label: string;
  color: string;
  id: string;
  type?: "number" | "text";
  min?: string;
  defaultValue?: string;
  required?: boolean;
}

export const MacroInputField = ({
  name,
  label,
  color,
  id,
  type = "number",
  min = "0",
  defaultValue = "0",
  required = false,
}: MacroInputFieldProps) => {
  return (
    <div className={ `bg-[${color}]/5 rounded-xl p-3 ` }>
      <label 
        htmlFor={ id } 
        className={ `block text-sm font-medium text-[${color}] mb-2 whitespace-nowrap` }
      >
        { label }
      </label>
      <input
        name={ name }
        id={ id }
        type={ type }
        min={ min }
        defaultValue={ defaultValue }
        required={ required }
        className={ `w-[120px] px-3 py-2 border border-[#E5E5E5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[${color}] focus:border-transparent transition-all duration-200` }
      />
    </div>
  );
};

