import { iconRegistry } from "@/lib/icon-registry";
import { HelpCircle } from "lucide-react";

interface CategoryIconProps {
  iconName: string;
  className?: string;
  style?: React.CSSProperties;
}

export function CategoryIcon({ iconName, className, style }: CategoryIconProps) {
  const IconComponent = iconRegistry[iconName] || HelpCircle;
  return <IconComponent className={className} style={style} />;
}
