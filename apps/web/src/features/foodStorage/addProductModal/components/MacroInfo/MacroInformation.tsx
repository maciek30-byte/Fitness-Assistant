import { MacroInputField } from "./MacroInputField";

export const MacroInformation = () => {
  return (
      <div className="flex flex-nowrap justify-center items-center gap-3">
        <MacroInputField 
          name="protein" 
          id="protein-input" 
          label="Protein (g)"
          color="#4A7C59"
          required 
        />
        <MacroInputField 
          name="carbs" 
          id="carbs-input" 
          label="Carbs (g)"
          color="#87CEEB"
          required 
        />
        <MacroInputField 
          name="fat" 
          id="fat-input" 
          label="Fat (g)"
          color="#FF7F50"
          required 
        />
        <MacroInputField 
          name="kcal" 
          id="calories-input" 
          label="Calories (kcal)"
          color="#FFD700" 
          required 
        />
      </div>
  );
};
