import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  description?: string;
  trend?: string;
  variant?: "default" | "electric" | "success";
}

const StatsCard = ({ 
  title, 
  value, 
  icon: Icon, 
  description, 
  trend,
  variant = "default"
}: StatsCardProps) => {
  const variantStyles = {
    default: "border-border",
    electric: "border-electric/20 bg-gradient-to-br from-electric/5 to-transparent shadow-electric/20",
    success: "border-success/20 bg-gradient-to-br from-success/5 to-transparent"
  };

  const iconStyles = {
    default: "text-muted-foreground",
    electric: "text-electric",
    success: "text-success"
  };

  return (
    <Card className={`${variantStyles[variant]} transition-all duration-300 hover:shadow-lg`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className={`h-4 w-4 ${iconStyles[variant]}`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">{value}</div>
        {description && (
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        )}
        {trend && (
          <div className="text-xs text-success mt-1">{trend}</div>
        )}
      </CardContent>
    </Card>
  );
};

export default StatsCard;