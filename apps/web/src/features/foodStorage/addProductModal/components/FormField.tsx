interface Option {
  value: string;
  label: string;
}

interface FormFieldProps {
  id: string;
  name: string;
  label: string;
  type: "text" | "number" | "select";
  placeholder?: string;
  required?: boolean;
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: string | number;
  options?: Option[];
}

export const FormField = ({
  id,
  name,
  label,
  type,
  placeholder,
  required = false,
  min,
  max,
  step,
  defaultValue,
  options,
}: FormFieldProps) => {
  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-[#333333]"
      >
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      {type === "select" ? (
        <select
          id={id}
          name={name}
          defaultValue={defaultValue}
          required={required}
          className="w-full px-3 py-2 border border-[#E5E5E5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A7C59] focus:border-transparent transition-all duration-200"
        >
          {options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          required={required}
          min={min}
          max={max}
          step={step}
          defaultValue={defaultValue}
          className="w-full px-3 py-2 border border-[#E5E5E5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A7C59] focus:border-transparent transition-all duration-200"
        />
      )}
    </div>
  );
};