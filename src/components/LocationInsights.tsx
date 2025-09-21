import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, TrendingUp } from "lucide-react";

interface CountyData {
  name: string;
  vehicles: number;
  percentage: number;
  growth: string;
}

interface CityData {
  name: string;
  vehicles: number;
  county: string;
}

interface LocationInsightsProps {
  counties: CountyData[];
  cities: CityData[];
}

const LocationInsights = ({ counties, cities }: LocationInsightsProps) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader className="flex flex-row items-center gap-2">
          <MapPin className="w-5 h-5 text-electric" />
          <CardTitle className="text-lg font-semibold">Top Counties</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {counties.map((county, index) => (
              <div key={county.name} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-electric/20 flex items-center justify-center text-sm font-bold text-electric">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium">{county.name} County</div>
                    <div className="text-sm text-muted-foreground">
                      {county.vehicles.toLocaleString()} vehicles ({county.percentage}%)
                    </div>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-success/20 text-success border-success/30">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {county.growth}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center gap-2">
          <MapPin className="w-5 h-5 text-success" />
          <CardTitle className="text-lg font-semibold">Top Cities</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {cities.map((city, index) => (
              <div key={city.name} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center text-sm font-bold text-success">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium">{city.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {city.vehicles.toLocaleString()} vehicles • {city.county} County
                    </div>
                  </div>
                </div>
                <div className="h-2 w-16 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-success rounded-full transition-all duration-1000"
                    style={{ width: `${Math.min((city.vehicles / cities[0].vehicles) * 100, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LocationInsights;