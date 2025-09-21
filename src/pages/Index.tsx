import { Car, Zap, MapPin, TrendingUp, Battery } from "lucide-react";
import { useEVData } from "@/hooks/useEVData";
import DashboardHeader from "@/components/DashboardHeader";
import StatsCard from "@/components/StatsCard";
import ManufacturerChart from "@/components/ManufacturerChart";
import RangeAnalysis from "@/components/RangeAnalysis";
import YearlyTrends from "@/components/YearlyTrends";
import LocationInsights from "@/components/LocationInsights";
import LoadingDashboard from "@/components/LoadingDashboard";

const Index = () => {
  const { data, loading, error } = useEVData();

  if (loading) {
    return <LoadingDashboard />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-destructive mb-4">Error Loading Data</h1>
          <p className="text-muted-foreground">{error}</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return <LoadingDashboard />;
  }

  const teslaData = data.manufacturerBreakdown.find(m => m.name === 'TESLA');
  const teslaPercentage = teslaData ? teslaData.percentage : 0;
  
  const latestYear = data.yearlyTrends[data.yearlyTrends.length - 1];
  const previousYear = data.yearlyTrends[data.yearlyTrends.length - 2];
  const growthRate = previousYear 
    ? Math.round(((latestYear.registrations - previousYear.registrations) / previousYear.registrations) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader totalVehicles={data.totalVehicles} />
      
      <main className="container mx-auto px-6 py-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Vehicles"
            value={data.totalVehicles.toLocaleString()}
            icon={Car}
            description="Electric vehicles registered"
            variant="electric"
          />
          <StatsCard
            title="Average Range"
            value={`${data.averageRange} mi`}
            icon={Battery}
            description="Mean electric range"
            trend={`Based on ${data.rangeDistribution.reduce((sum, item) => sum + item.vehicles, 0).toLocaleString()} vehicles`}
            variant="success"
          />
          <StatsCard
            title="Tesla Dominance"
            value={`${teslaPercentage}%`}
            icon={Zap}
            description="Market share leader"
          />
          <StatsCard
            title="Growth Rate"
            value={`${growthRate > 0 ? '+' : ''}${growthRate}%`}
            icon={TrendingUp}
            description="YoY registration change"
            variant="success"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <ManufacturerChart data={data.manufacturerBreakdown} />
          <RangeAnalysis data={data.rangeDistribution} />
        </div>

        {/* Trends */}
        <div className="grid grid-cols-1 mb-8">
          <YearlyTrends data={data.yearlyTrends} />
        </div>

        {/* Location Insights */}
        <LocationInsights counties={data.topCounties} cities={data.topCities} />
      </main>
    </div>
  );
};

export default Index;
