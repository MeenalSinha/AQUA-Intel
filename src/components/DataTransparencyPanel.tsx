import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Database, ExternalLink, RefreshCw, Shield } from "lucide-react";

const dataSources = [
  {
    name: "India Meteorological Department (IMD)",
    description: "Real-time rainfall data and weather forecasts",
    status: "live",
    lastUpdated: "2 min ago",
    url: "https://mausam.imd.gov.in",
  },
  {
    name: "Central Water Commission",
    description: "Reservoir storage levels across major dams",
    status: "live",
    lastUpdated: "1 hour ago",
    url: "https://cwc.gov.in",
  },
  {
    name: "Central Ground Water Board",
    description: "Groundwater level monitoring data",
    status: "live",
    lastUpdated: "Daily",
    url: "https://cgwb.gov.in",
  },
  {
    name: "Drought Early Warning System",
    description: "Drought index and vulnerability assessments",
    status: "live",
    lastUpdated: "Weekly",
    url: "https://droughtmonitoring.in",
  },
];

const DataTransparencyPanel = () => {
  return (
    <section className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ocean-light border border-ocean/20 mb-4">
            <Database className="w-4 h-4 text-ocean" />
            <span className="text-sm font-medium text-ocean">Open Data Sources</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Data Transparency
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            AQUA-Intel uses verified government data sources to ensure accuracy and credibility. 
            All sources are publicly available.
          </p>
        </div>

        {/* Data Sources Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {dataSources.map((source, index) => (
            <Card key={index} variant="glass" className="group hover:shadow-ocean-lg transition-all">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-foreground">{source.name}</h3>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ocean hover:text-ocean-dark transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{source.description}</p>
                    <div className="flex items-center gap-4 text-xs">
                      <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-status-safe animate-pulse" />
                        <span className="text-status-safe font-medium capitalize">{source.status}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <RefreshCw className="w-3 h-3" />
                        <span>Updated {source.lastUpdated}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Badge */}
        <Card variant="ocean" className="max-w-2xl mx-auto mt-12">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-ocean flex items-center justify-center flex-shrink-0">
                <Shield className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Verified & Trusted Data</h3>
                <p className="text-sm text-muted-foreground">
                  All data is sourced from official government agencies and verified for accuracy. 
                  Our AI models are trained on 10+ years of historical data to ensure reliable predictions.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default DataTransparencyPanel;
