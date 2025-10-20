import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  valueColor?: string;
  testId?: string;
}

export function StatCard({
  title,
  value,
  icon: Icon,
  valueColor = "text-foreground",
  testId,
}: StatCardProps) {
  return (
    <Card className="p-6 hover-elevate" data-testid={testId}>
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground mb-1">
            {title}
          </p>
          <p
            className={`text-3xl font-bold font-mono tracking-tight ${valueColor}`}
          >
            {value}
          </p>
        </div>
        <div className="flex-shrink-0">
          <div className="h-12 w-12 rounded-md bg-primary/10 flex items-center justify-center">
            <Icon className="h-6 w-6 text-primary" />
          </div>
        </div>
      </div>
    </Card>
  );
}
