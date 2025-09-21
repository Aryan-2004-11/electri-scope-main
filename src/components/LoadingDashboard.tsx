import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

const LoadingDashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-secondary rounded-lg animate-pulse" />
            <div>
              <div className="h-6 w-48 bg-secondary rounded animate-pulse mb-2" />
              <div className="h-4 w-64 bg-secondary rounded animate-pulse" />
            </div>
          </div>
        </div>
      </header>
      
      <main className="container mx-auto px-6 py-8">
        <div className="flex items-center justify-center h-64">
          <Card className="w-full max-w-md">
            <CardContent className="flex flex-col items-center justify-center p-8">
              <Loader2 className="w-8 h-8 animate-spin text-electric mb-4" />
              <h3 className="text-lg font-semibold mb-2">Loading EV Data</h3>
              <p className="text-sm text-muted-foreground text-center">
                Processing 50,000+ electric vehicle records...
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default LoadingDashboard;