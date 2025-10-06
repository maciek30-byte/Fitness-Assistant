interface SummaryCardProps {
  label:string,
  gramAmount: number
}

//@TODO SIMPLIFY IT IN NEXT SPRINTS//
const getLabelColor = (label: string): string => {
  const lowerLabel = label.toLowerCase();
  
  if (lowerLabel.includes('protein')) return '#E74C3C';
  if (lowerLabel.includes('carb')) return '#3498DB';
  if (lowerLabel.includes('fat')) return '#F39C12';
  if (lowerLabel.includes('calorie')) return '#2C3E50';
  if (lowerLabel.includes('fiber')) return '#27AE60';
  if (lowerLabel.includes('sugar')) return '#9B59B6';
  if (lowerLabel.includes('sodium')) return '#E67E22';
  if (lowerLabel.includes('energy')) return '#2C3E50';
  
  return '#4A7C59';
};

export const SummaryCard = ({label, gramAmount}:SummaryCardProps)=>{
  const labelColor = getLabelColor(label);
  
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 text-center">
      <div className="text-2xl font-bold" style={{color: labelColor}}>
        {gramAmount.toFixed(1)}g
      </div>
      <div className="text-sm text-[#666666]">{label}</div>
    </div>
  )
}