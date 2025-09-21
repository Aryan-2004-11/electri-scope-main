import { Zap } from "lucide-react";

interface DashboardHeaderProps {
  totalVehicles?: number;
}

const DashboardHeader = ({ totalVehicles }: DashboardHeaderProps) => {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-electric to-success rounded-lg shadow-electric">
            <Zap className="w-6 h-6 text-electric-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-electric to-success bg-clip-text text-transparent">
              EV Analytics Dashboard
            </h1>
            <p className="text-sm text-muted-foreground">
              Washington State Electric Vehicle Insights • {totalVehicles?.toLocaleString() || 'Loading...'} Records
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;