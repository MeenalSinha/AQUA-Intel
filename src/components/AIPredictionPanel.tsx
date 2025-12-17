import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, TrendingUp, AlertTriangle, Calendar, ChevronRight, Truck, Droplets, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PredictionData {
  day: string;
  date: string;
  riskScore: number;
  trend: "up" | "down" | "stable";
}

const predictions: PredictionData[] = [
  { day: "Today", date: "Dec 17", riskScore: 42, trend: "stable" },
  { day: "Tomorrow", date: "Dec 18", riskScore: 45, trend: "up" },
  { day: "Wed", date: "Dec 19", riskScore: 52, trend: "up" },
  { day: "Thu", date: "Dec 20", riskScore: 58, trend: "up" },
  { day: "Fri", date: "Dec 21", riskScore: 55, trend: "down" },
  { day: "Sat", date: "Dec 22", riskScore: 48, trend: "down" },
  { day: "Sun", date: "Dec 23", riskScore: 45, trend: "down" },
];

const getTangibleImpact = (maxRisk: number, highRiskDays: number) => {
  if (maxRisk >= 70) {
    return {
      headline: "Likely tanker dependency in 5-7 days",
      storage: "Store 3-4 days of water now",
      window: "Peak risk: Thu-Fri",
    };
  }
  if (maxRisk >= 50) {
    return {
      headline: "Possible supply disruptions mid-week",
      storage: "Store 2-3 days of water",
      window: "Peak risk: Thursday",
    };
  }
  return {
    headline: "Normal supply expected this week",
    storage: "Maintain usual storage",
    window: "No high-risk days",
  };
};

const getRiskColor = (score: number) => {
  if (score < 40) return "bg-status-safe";
  if (score < 60) return "bg-status-moderate";
  return "bg-status-critical";
};

const getRiskText = (score: number) => {
  if (score < 40) return "text-status-safe";
  if (score < 60) return "text-status-moderate";
  return "text-status-critical";
};

const AIPredictionPanel = () => {
  const maxRisk = Math.max(...predictions.map((p) => p.riskScore));
  const avgRisk = Math.round(predictions.reduce((sum, p) => sum + p.riskScore, 0) / predictions.length);
  const highRiskDays = predictions.filter((p) => p.riskScore >= 50).length;

  return (
    <section id="predictions" className="py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-aqua-light border border-aqua/20 mb-4">
            <Brain className="w-4 h-4 text-aqua" />
            <span className="text-sm font-medium text-aqua-dark">AI-Powered Predictions</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            7-Day Water Scarcity Forecast
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our AI model analyzes historical rainfall, seasonal patterns, and reservoir trends 
            to predict water shortage probability
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Prediction Chart */}
          <Card variant="ocean" className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-ocean" />
                Risk Trend Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Chart */}
              <div className="relative h-64 mb-6">
                <div className="absolute inset-0 flex items-end justify-between gap-2 px-2">
                  {predictions.map((prediction, index) => (
                    <div
                      key={prediction.day}
                      className="flex-1 flex flex-col items-center gap-2"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="relative w-full flex justify-center">
                        <span className={`text-xs font-semibold ${getRiskText(prediction.riskScore)}`}>
                          {prediction.riskScore}%
                        </span>
                      </div>
                      <div
                        className={`w-full rounded-t-lg transition-all duration-500 ${getRiskColor(prediction.riskScore)}`}
                        style={{ height: `${(prediction.riskScore / 100) * 180}px` }}
                      />
                      <div className="text-center">
                        <p className="text-xs font-medium text-foreground">{prediction.day}</p>
                        <p className="text-xs text-muted-foreground">{prediction.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Risk Threshold Lines */}
                <div className="absolute left-0 right-0 top-[30%] border-t border-dashed border-status-critical/30" />
                <div className="absolute left-0 right-0 top-[50%] border-t border-dashed border-status-moderate/30" />
                <div className="absolute -left-8 top-[30%] -translate-y-1/2 text-xs text-status-critical hidden lg:block">60%</div>
                <div className="absolute -left-8 top-[50%] -translate-y-1/2 text-xs text-status-moderate hidden lg:block">40%</div>
              </div>

              {/* Prediction Explanation */}
              <div className="p-4 rounded-xl bg-status-moderate-bg border border-status-moderate/20">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-status-moderate mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground mb-1">Moderate Risk Expected Mid-Week</p>
                    <p className="text-sm text-muted-foreground">
                      Based on current analysis: <strong>Low rainfall forecast</strong> combined with 
                      <strong> falling reservoir levels</strong> may increase water stress by Thursday. 
                      Consider storing additional water.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Summary Stats - Tangible Impact */}
          <div className="space-y-6">
            {/* Main Impact Card */}
            <Card variant="ocean" className="border-2 border-status-moderate/30">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-status-moderate-bg flex items-center justify-center">
                    <Truck className="w-6 h-6 text-status-moderate" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">What This Means</p>
                    <p className="text-lg font-bold text-foreground">{getTangibleImpact(maxRisk, highRiskDays).headline}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card variant="glass">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-ocean-light flex items-center justify-center">
                    <Droplets className="w-7 h-7 text-ocean" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Recommended Storage</p>
                    <p className="text-xl font-bold text-foreground">{getTangibleImpact(maxRisk, highRiskDays).storage}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card variant="glass">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-status-critical-bg flex items-center justify-center">
                    <Clock className="w-7 h-7 text-status-critical" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Peak Risk Window</p>
                    <p className="text-xl font-bold text-foreground">{getTangibleImpact(maxRisk, highRiskDays).window}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card variant="glass">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-aqua-light flex items-center justify-center">
                    <Calendar className="w-7 h-7 text-aqua" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Chance of Shortage</p>
                    <p className={`text-3xl font-bold ${getRiskText(avgRisk)}`}>{avgRisk}%</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Average over next 7 days
                </p>
              </CardContent>
            </Card>

            <Button variant="ocean" className="w-full gap-2">
              View 14-Day Forecast
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIPredictionPanel;
