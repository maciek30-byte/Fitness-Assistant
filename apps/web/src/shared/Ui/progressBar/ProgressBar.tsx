export const ProgressBar: React.FC<{
  label: string;
  current: number;
  target: number;
  color: string;
  icon: React.ReactNode;
  unit: string;
}> = ({ label, current, target, color, icon, unit }) => {
  const getPercentage = (current: number, target: number) =>
    Math.min((current / target) * 100, 100);
  const percentage = getPercentage(current, target);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          { icon }
          <span className="font-medium text-[#333333]">{ label }</span>
        </div>
        <span className="text-sm text-[#666666]">
            { current.toFixed(1) }/{ target }{ unit }
          </span>
      </div>

      <div className="w-full bg-[#E5E5E5] rounded-full h-3 mb-2">
        <div
          className={ `h-3 rounded-full transition-all duration-500 ease-out ${color}` }
          style={ { width: `${percentage}%` } }
        ></div>
      </div>
    </div>
  );
};