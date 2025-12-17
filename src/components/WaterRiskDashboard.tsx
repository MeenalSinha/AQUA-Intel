import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Search, TrendingDown, Droplets, CloudRain, Gauge, Info, AlertTriangle, Truck, Timer } from "lucide-react";

type RiskLevel = "safe" | "moderate" | "critical";

interface LocationData {
  name: string;
  state: string;
  riskLevel: RiskLevel;
  riskScore: number;
  reservoirLevel: number;
  rainfallDeficit: number;
  groundwaterLevel: string;
  lastRainfallDays: number;
}

const mockLocations: LocationData[] = [
  { name: "Pune", state: "Maharashtra", riskLevel: "safe", riskScore: 22, reservoirLevel: 78, rainfallDeficit: -5, groundwaterLevel: "Normal", lastRainfallDays: 3 },
  { name: "Chennai", state: "Tamil Nadu", riskLevel: "critical", riskScore: 85, reservoirLevel: 23, rainfallDeficit: 45, groundwaterLevel: "Critical", lastRainfallDays: 28 },
  { name: "Bengaluru", state: "Karnataka", riskLevel: "moderate", riskScore: 58, reservoirLevel: 45, rainfallDeficit: 28, groundwaterLevel: "Low", lastRainfallDays: 14 },
  { name: "Hyderabad", state: "Telangana", riskLevel: "moderate", riskScore: 52, reservoirLevel: 52, rainfallDeficit: 18, groundwaterLevel: "Moderate", lastRainfallDays: 10 },
  { name: "Jaipur", state: "Rajasthan", riskLevel: "critical", riskScore: 78, reservoirLevel: 28, rainfallDeficit: 55, groundwaterLevel: "Critical", lastRainfallDays: 35 },
];

const getAlertMessage = (location: LocationData) => {
  if (location.riskLevel === "critical") {
    return {
      title: "🚨 Emergency Mode",
      message: "Tanker dependency likely within 3-5 days. Store water now and reduce usage immediately.",
      impact: "Your household may need tanker water soon",
      action: "Store 2-3 days of emergency water",
    };
  }
  if (location.riskLevel === "moderate") {
    return {
      title: "⚠️ Plan Ahead",
      message: "Water supply may reduce in coming days. Start conserving and check storage.",
      impact: "Possible supply disruptions next week",
      action: "Fill all containers during supply hours",
    };
  }
  return {
    title: "✅ Situation Normal",
    message: "Water supply is stable in your area. Continue regular usage with basic conservation.",
    impact: "No immediate concerns for your household",
    action: "Maintain normal conservation habits",
  };
};

const getWhyThisAlert = (location: LocationData) => {
  const reasons: string[] = [];
  if (location.rainfallDeficit > 20) reasons.push(`Low rainfall (${location.rainfallDeficit}% below normal) in last 14 days`);
  if (location.reservoirLevel < 40) reasons.push(`Reservoir at only ${location.reservoirLevel}% capacity`);
  if (location.groundwaterLevel === "Critical" || location.groundwaterLevel === "Low") reasons.push(`Groundwater levels are ${location.groundwaterLevel.toLowerCase()}`);
  if (location.lastRainfallDays > 7) reasons.push(`No significant rainfall for ${location.lastRainfallDays} days`);
  if (reasons.length === 0) reasons.push("All water indicators are within normal range");
  return reasons;
};

const getRiskConfig = (level: RiskLevel) => {
  switch (level) {
    case "safe":
      return {
        label: "Normal",
        emoji: "🟢",
        bgClass: "bg-status-safe-bg",
        textClass: "text-status-safe",
        borderClass: "border-status-safe",
      };
    case "moderate":
      return {
        label: "Moderate",
        emoji: "🟡",
        bgClass: "bg-status-moderate-bg",
        textClass: "text-status-moderate",
        borderClass: "border-status-moderate",
      };
    case "critical":
      return {
        label: "Critical",
        emoji: "🔴",
        bgClass: "bg-status-critical-bg",
        textClass: "text-status-critical",
        borderClass: "border-status-critical",
      };
  }
};

const WaterRiskDashboard = () => {
  const [selectedLocation, setSelectedLocation] = useState<LocationData>(mockLocations[0]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredLocations = mockLocations.filter(
    (loc) =>
      loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.state.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const riskConfig = getRiskConfig(selectedLocation.riskLevel);

  return (
    <section id="dashboard" className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ocean-light border border-ocean/20 mb-4">
            <MapPin className="w-4 h-4 text-ocean" />
            <span className="text-sm font-medium text-ocean">Location-Based Monitoring</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Water Risk Dashboard
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Select your district or city to view real-time water stress levels and risk assessments
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Location Selector */}
          <Card variant="glass" className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Search className="w-5 h-5 text-ocean" />
                Select Location
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search district or city..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-secondary/50 border border-border focus:border-ocean focus:ring-2 focus:ring-ocean/20 outline-none transition-all text-sm"
                />
              </div>
              <div className="space-y-2 max-h-[300px] overflow-y-auto">
                {filteredLocations.map((location) => {
                  const config = getRiskConfig(location.riskLevel);
                  return (
                    <button
                      key={location.name}
                      onClick={() => setSelectedLocation(location)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${
                        selectedLocation.name === location.name
                          ? "bg-ocean text-primary-foreground"
                          : "bg-secondary/50 hover:bg-secondary"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <MapPin className="w-4 h-4" />
                        <div className="text-left">
                          <p className="font-medium text-sm">{location.name}</p>
                          <p className={`text-xs ${selectedLocation.name === location.name ? "opacity-80" : "text-muted-foreground"}`}>
                            {location.state}
                          </p>
                        </div>
                      </div>
                      <span className="text-lg">{config.emoji}</span>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Main Status Display */}
          <Card variant="ocean" className={`lg:col-span-2 border-2 ${riskConfig.borderClass}`}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Current Water Status</p>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    {selectedLocation.name}, {selectedLocation.state}
                  </CardTitle>
                </div>
                <div className={`px-4 py-2 rounded-full ${riskConfig.bgClass} ${riskConfig.textClass} font-semibold flex items-center gap-2`}>
                  <span className="text-xl">{riskConfig.emoji}</span>
                  {riskConfig.label}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Smart Alert Message */}
              {(() => {
                const alert = getAlertMessage(selectedLocation);
                return (
                  <div className={`mb-6 p-4 rounded-xl border ${
                    selectedLocation.riskLevel === "critical" 
                      ? "bg-status-critical-bg border-status-critical/30" 
                      : selectedLocation.riskLevel === "moderate"
                      ? "bg-status-moderate-bg border-status-moderate/30"
                      : "bg-status-safe-bg border-status-safe/30"
                  }`}>
                    <div className="flex items-start gap-3">
                      {selectedLocation.riskLevel === "critical" ? (
                        <Truck className="w-5 h-5 text-status-critical mt-0.5" />
                      ) : selectedLocation.riskLevel === "moderate" ? (
                        <AlertTriangle className="w-5 h-5 text-status-moderate mt-0.5" />
                      ) : (
                        <Timer className="w-5 h-5 text-status-safe mt-0.5" />
                      )}
                      <div className="flex-1">
                        <p className="font-semibold text-foreground mb-1">{alert.title}</p>
                        <p className="text-sm text-muted-foreground mb-2">{alert.message}</p>
                        <div className="flex flex-wrap gap-4 text-xs">
                          <span className="font-medium text-foreground">Impact: <span className="font-normal text-muted-foreground">{alert.impact}</span></span>
                          <span className="font-medium text-foreground">Action: <span className="font-normal text-muted-foreground">{alert.action}</span></span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Risk Score */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-muted-foreground">Water Situation</span>
                  <span className={`text-2xl font-bold ${riskConfig.textClass}`}>{selectedLocation.riskScore}%</span>
                </div>
                <div className="h-4 bg-secondary rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      selectedLocation.riskLevel === "safe"
                        ? "bg-status-safe"
                        : selectedLocation.riskLevel === "moderate"
                        ? "bg-status-moderate"
                        : "bg-status-critical"
                    }`}
                    style={{ width: `${selectedLocation.riskScore}%` }}
                  />
                </div>
                <div className="flex justify-between mt-1 text-xs text-muted-foreground">
                  <span>0% (Healthy)</span>
                  <span>100% (Severe)</span>
                </div>
              </div>

              {/* Why This Alert */}
              <div className="mb-6 p-4 rounded-xl bg-secondary/50 border border-border">
                <div className="flex items-center gap-2 mb-3">
                  <Info className="w-4 h-4 text-ocean" />
                  <span className="text-sm font-semibold text-foreground">Why this alert?</span>
                </div>
                <ul className="space-y-2">
                  {getWhyThisAlert(selectedLocation).map((reason, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-ocean mt-1">•</span>
                      {reason}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-muted-foreground mt-3 pt-3 border-t border-border">
                  Data sources: IMD rainfall data • Central Water Commission reservoir levels • CGWB groundwater monitoring
                </p>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-secondary/50">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-ocean-light flex items-center justify-center">
                      <Droplets className="w-4 h-4 text-ocean" />
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">Reservoir Level</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground">{selectedLocation.reservoirLevel}%</p>
                  <p className="text-xs text-muted-foreground mt-1">of total capacity</p>
                </div>

                <div className="p-4 rounded-xl bg-secondary/50">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-aqua-light flex items-center justify-center">
                      <CloudRain className="w-4 h-4 text-aqua" />
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">Rainfall Deficit</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground flex items-center gap-1">
                    {selectedLocation.rainfallDeficit > 0 ? "+" : ""}{selectedLocation.rainfallDeficit}%
                    {selectedLocation.rainfallDeficit > 0 && <TrendingDown className="w-4 h-4 text-status-critical" />}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">vs. seasonal average</p>
                </div>

                <div className="p-4 rounded-xl bg-secondary/50">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-wave-light flex items-center justify-center">
                      <Gauge className="w-4 h-4 text-wave" />
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">Groundwater</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground">{selectedLocation.groundwaterLevel}</p>
                  <p className="text-xs text-muted-foreground mt-1">current status</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 mt-6">
                <Button variant="ocean" className="gap-2">
                  <Bell className="w-4 h-4" />
                  Set Alert for This Location
                </Button>
                <Button variant="glass" className="gap-2">
                  View Detailed Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

import { Bell } from "lucide-react";
export default WaterRiskDashboard;
