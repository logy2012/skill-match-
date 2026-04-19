interface SkillBarProps {
  name: string;
  level: number;
  target: number;
}

export function SkillBar({ name, level, target }: SkillBarProps) {
  const gap = target - level;
  
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-2">
        <span className="text-sm font-medium text-gray-700">{name}</span>
        <span className="text-sm text-gray-500">{level}% / {target}%</span>
      </div>
      <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
        <div 
          className="absolute h-full bg-blue-600 rounded-full transition-all duration-500"
          style={{ width: `${level}%` }}
        ></div>
        <div 
          className="absolute h-full bg-blue-200 rounded-full transition-all duration-500"
          style={{ width: `${target}%` }}
        ></div>
      </div>
      {gap > 0 && (
        <p className="text-xs text-gray-500 mt-1">Gap: {gap}% to reach target</p>
      )}
    </div>
  );
}
