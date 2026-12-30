import type { FC } from "react";
import type { LucideIcon } from "lucide-react";

interface MilestoneBoxProps {
  value: string;
  name: string;
  icon: LucideIcon;
}

const MilestoneBox: FC<MilestoneBoxProps> = ({ value, name, icon: Icon }) => {
  return (
    <div className="milestone">
      <span className="milestone__icon" aria-hidden="true">
        <Icon size={22} strokeWidth={1.9} />
      </span>
      <div>
        <p className="milestone__value">{value}</p>
        <p className="milestone__label">{name}</p>
      </div>
    </div>
  );
};

export default MilestoneBox;
