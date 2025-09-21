import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";

interface YearlyData {
  year: string;
  registrations: number;
  cumulative: number;
}

interface YearlyTrendsProps {
  data: YearlyData[];
}

const YearlyTrends = ({ data }: YearlyTrendsProps) => {
  return (
    <Card className="col-span-3">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">EV Adoption Trends by Year</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <defs>
              <linearGradient id="registrationsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--electric))" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="hsl(var(--electric))" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="year" 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
            />
            <Tooltip 
              formatter={(value: number, name: string) => [
                value.toLocaleString(), 
                name === "registrations" ? "New Registrations" : "Cumulative Total"
              ]}
              labelStyle={{ color: "hsl(var(--foreground))" }}
              contentStyle={{ 
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px"
              }}
            />
            <Area
              type="monotone"
              dataKey="registrations"
              stroke="hsl(var(--electric))"
              fillOpacity={1}
              fill="url(#registrationsGradient)"
              strokeWidth={3}
            />
            <Line
              type="monotone"
              dataKey="cumulative"
              stroke="hsl(var(--success))"
              strokeWidth={2}
              dot={{ fill: "hsl(var(--success))", r: 4 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default YearlyTrends;