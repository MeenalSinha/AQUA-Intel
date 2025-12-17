import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb, Droplet, Home, Leaf, CloudRain, AlertCircle, Calculator, Users, Container } from "lucide-react";
import { Button } from "@/components/ui/button";

// Household Survival Estimator Component
const HouseholdSurvivalEstimator = () => {
  const [familySize, setFamilySize] = useState(4);
  const [storageCapacity, setStorageCapacity] = useState(1000);
  const [usageMode, setUsageMode] = useState<"normal" | "conservation" | "emergency">("normal");
  
  // Usage per person per day (in liters)
  const usageRates = {
    normal: 150,      // Normal daily usage
    conservation: 80, // Conservation mode
    emergency: 40,    // Emergency rationing
  };
  
  const dailyUsage = familySize * usageRates[usageMode];
  const survivalDays = storageCapacity / dailyUsage;
  
  const getStatusColor = (days: number) => {
    if (days >= 5) return "text-status-safe";
    if (days >= 2) return "text-status-moderate";
    return "text-status-critical";
  };
  
  const getStatusBg = (days: number) => {
    if (days >= 5) return "bg-status-safe-bg border-status-safe/30";
    if (days >= 2) return "bg-status-moderate-bg border-status-moderate/30";
    return "bg-status-critical-bg border-status-critical/30";
  };

  return (
    <Card variant="ocean" className="mt-12 max-w-3xl mx-auto border-2 border-aqua/30">
      <CardContent className="pt-8 pb-8">
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-2xl bg-aqua-light flex items-center justify-center mx-auto mb-4">
            <Calculator className="w-10 h-10 text-aqua" />
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-2">
            Household Survival Estimator
          </h3>
          <p className="text-muted-foreground">
            How long can your household manage without water refill?
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Family Size */}
          <div className="p-5 rounded-xl bg-secondary/50 border border-border">
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-5 h-5 text-ocean" />
              <label className="font-medium text-foreground">Family Size</label>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFamilySize(Math.max(1, familySize - 1))}
                className="w-10 h-10"
              >
                -
              </Button>
              <span className="text-3xl font-bold text-foreground flex-1 text-center">{familySize}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFamilySize(Math.min(10, familySize + 1))}
                className="w-10 h-10"
              >
                +
              </Button>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-2">members</p>
          </div>
          
          {/* Storage Capacity */}
          <div className="p-5 rounded-xl bg-secondary/50 border border-border">
            <div className="flex items-center gap-2 mb-3">
              <Container className="w-5 h-5 text-ocean" />
              <label className="font-medium text-foreground">Storage</label>
            </div>
            <select 
              value={storageCapacity}
              onChange={(e) => setStorageCapacity(Number(e.target.value))}
              className="w-full p-3 rounded-lg bg-background border border-border focus:border-ocean outline-none text-lg font-semibold text-center"
            >
              <option value={200}>200 L</option>
              <option value={500}>500 L</option>
              <option value={1000}>1000 L</option>
              <option value={2000}>2000 L</option>
              <option value={5000}>5000 L</option>
            </select>
            <p className="text-xs text-muted-foreground text-center mt-2">total capacity</p>
          </div>
          
          {/* Usage Mode */}
          <div className="p-5 rounded-xl bg-secondary/50 border border-border">
            <div className="flex items-center gap-2 mb-3">
              <Droplet className="w-5 h-5 text-ocean" />
              <label className="font-medium text-foreground">Usage Mode</label>
            </div>
            <div className="space-y-2">
              {(["normal", "conservation", "emergency"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setUsageMode(mode)}
                  className={`w-full py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                    usageMode === mode
                      ? mode === "emergency"
                        ? "bg-status-critical text-white"
                        : mode === "conservation"
                        ? "bg-status-moderate text-white"
                        : "bg-ocean text-white"
                      : "bg-secondary hover:bg-secondary/80 text-muted-foreground"
                  }`}
                >
                  {mode === "normal" ? "Normal" : mode === "conservation" ? "Save Mode" : "Emergency"}
                </button>
              ))}
            </div>
          </div>
        </div>
        
        {/* Result */}
        <div className={`p-6 rounded-2xl border-2 ${getStatusBg(survivalDays)}`}>
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">Your household can manage for</p>
            <p className={`text-6xl font-bold mb-2 ${getStatusColor(survivalDays)}`}>
              ~{survivalDays.toFixed(1)} Days
            </p>
            <p className="text-sm text-muted-foreground">
              without water refill ({usageRates[usageMode]}L/person/day in {usageMode} mode)
            </p>
            
            <div className="mt-4 pt-4 border-t border-border/50 grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Daily consumption</p>
                <p className="font-semibold text-foreground">{dailyUsage} liters</p>
              </div>
              <div>
                <p className="text-muted-foreground">Total storage</p>
                <p className="font-semibold text-foreground">{storageCapacity} liters</p>
              </div>
            </div>
          </div>
        </div>
        
        {survivalDays < 3 && (
          <p className="text-sm text-status-critical text-center mt-4 font-medium">
            ⚠️ Consider increasing storage or switching to conservation mode
          </p>
        )}
      </CardContent>
    </Card>
  );
};

interface Tip {
  icon: React.ReactNode;
  title: string;
  description: string;
  riskLevel: "all" | "moderate" | "critical";
  category: string;
}

const tips: Tip[] = [
  {
    icon: <Home className="w-5 h-5" />,
    title: "Store Water Strategically",
    description: "Fill all available containers during supply hours. Clean storage tanks monthly to prevent contamination.",
    riskLevel: "all",
    category: "Storage",
  },
  {
    icon: <Droplet className="w-5 h-5" />,
    title: "Fix Leaky Taps Immediately",
    description: "A dripping tap can waste up to 15 liters per day. Check and repair all plumbing fixtures.",
    riskLevel: "all",
    category: "Conservation",
  },
  {
    icon: <CloudRain className="w-5 h-5" />,
    title: "Install Rainwater Harvesting",
    description: "Capture rooftop rainwater during monsoon. A 100 sq.m roof can collect 1 lakh liters annually.",
    riskLevel: "moderate",
    category: "Harvesting",
  },
  {
    icon: <Leaf className="w-5 h-5" />,
    title: "Reuse Greywater",
    description: "Use water from washing vegetables and clothes for plants. Install simple greywater systems.",
    riskLevel: "moderate",
    category: "Reuse",
  },
  {
    icon: <AlertCircle className="w-5 h-5" />,
    title: "Emergency Water Rationing",
    description: "Limit bathing to 20 liters, use bucket instead of shower. Prioritize drinking and cooking needs.",
    riskLevel: "critical",
    category: "Rationing",
  },
  {
    icon: <Lightbulb className="w-5 h-5" />,
    title: "Community Coordination",
    description: "Share tanker schedules with neighbors. Organize bulk water purchases for better rates.",
    riskLevel: "critical",
    category: "Community",
  },
];

const RecommendationsSection = () => {
  return (
    <section id="tips" className="py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-status-safe-bg border border-status-safe/20 mb-4">
            <Lightbulb className="w-4 h-4 text-status-safe" />
            <span className="text-sm font-medium text-status-safe">Actionable Advice</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Smart Water Tips
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Personalized recommendations based on your area's current risk level. 
            Simple actions that make a big difference.
          </p>
        </div>

        {/* Risk Level Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary">
            <div className="w-3 h-3 rounded-full bg-status-safe" />
            <span className="text-sm font-medium">All Conditions</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary">
            <div className="w-3 h-3 rounded-full bg-status-moderate" />
            <span className="text-sm font-medium">Moderate Risk</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary">
            <div className="w-3 h-3 rounded-full bg-status-critical" />
            <span className="text-sm font-medium">Critical Risk</span>
          </div>
        </div>

        {/* Tips Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tips.map((tip, index) => (
            <Card
              key={index}
              variant="ocean"
              className={`group hover:scale-[1.02] transition-all duration-300 ${
                tip.riskLevel === "critical"
                  ? "border-status-critical/30 hover:border-status-critical/50"
                  : tip.riskLevel === "moderate"
                  ? "border-status-moderate/30 hover:border-status-moderate/50"
                  : "border-ocean/20 hover:border-ocean/40"
              }`}
            >
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      tip.riskLevel === "critical"
                        ? "bg-status-critical-bg text-status-critical"
                        : tip.riskLevel === "moderate"
                        ? "bg-status-moderate-bg text-status-moderate"
                        : "bg-ocean-light text-ocean"
                    }`}
                  >
                    {tip.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full ${
                          tip.riskLevel === "critical"
                            ? "bg-status-critical-bg text-status-critical"
                            : tip.riskLevel === "moderate"
                            ? "bg-status-moderate-bg text-status-moderate"
                            : "bg-ocean-light text-ocean"
                        }`}
                      >
                        {tip.category}
                      </span>
                    </div>
                    <h3 className="font-semibold text-foreground mb-2 group-hover:text-ocean transition-colors">
                      {tip.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {tip.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Household Survival Estimator - THE WOW FEATURE */}
        <HouseholdSurvivalEstimator />
      </div>
    </section>
  );
};

export default RecommendationsSection;
