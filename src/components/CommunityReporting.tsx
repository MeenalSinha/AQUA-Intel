import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, MapPin, Send, CheckCircle, AlertCircle, Clock, Droplets } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type IssueType = "dry_taps" | "empty_tank" | "tanker_dependency" | "other";

interface ReportData {
  location: string;
  issueType: IssueType;
  description: string;
  severity: "low" | "medium" | "high";
}

const issueTypes = [
  { id: "dry_taps", label: "Dry Taps", icon: "🚰", description: "No water from municipal supply" },
  { id: "empty_tank", label: "Empty Tank", icon: "🪣", description: "Community tank is empty" },
  { id: "tanker_dependency", label: "Tanker Dependency", icon: "🚛", description: "Relying on water tankers" },
  { id: "other", label: "Other Issue", icon: "📝", description: "Other water-related problem" },
];

const recentReports = [
  { location: "Koramangala, Bengaluru", issue: "Dry Taps", time: "2 hours ago", verified: true, reportCount: 5, isRecent: true },
  { location: "T Nagar, Chennai", issue: "Empty Tank", time: "5 hours ago", verified: true, reportCount: 8, isRecent: true },
  { location: "Banjara Hills, Hyderabad", issue: "Low Pressure", time: "8 hours ago", verified: false, reportCount: 2, isRecent: true },
  { location: "Vaishali Nagar, Jaipur", issue: "Tanker Dependency", time: "12 hours ago", verified: true, reportCount: 12, isRecent: false },
];

const CommunityReporting = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<ReportData>({
    location: "",
    issueType: "dry_taps",
    description: "",
    severity: "medium",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitted(true);
    
    toast({
      title: "Report Submitted Successfully!",
      description: "Thank you for contributing to community water monitoring.",
    });

    // Reset after showing success
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        location: "",
        issueType: "dry_taps",
        description: "",
        severity: "medium",
      });
    }, 3000);
  };

  return (
    <section id="report" className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-wave-light border border-wave/20 mb-4">
            <Users className="w-4 h-4 text-wave" />
            <span className="text-sm font-medium text-foreground">Community-Powered Data</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Report Water Issues
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Help improve water monitoring accuracy by reporting issues in your area. 
            No login required - your reports matter!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Report Form */}
          <Card variant="ocean">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Droplets className="w-5 h-5 text-ocean" />
                Submit a Report
              </CardTitle>
            </CardHeader>
            <CardContent>
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-status-safe-bg flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-status-safe" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Report Submitted!</h3>
                  <p className="text-muted-foreground">
                    Thank you for helping your community stay informed.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Location Input */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Your Location
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="text"
                        placeholder="Enter your area, district, or city"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-secondary/50 border border-border focus:border-ocean focus:ring-2 focus:ring-ocean/20 outline-none transition-all"
                        required
                      />
                    </div>
                  </div>

                  {/* Issue Type Selection */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Type of Issue
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {issueTypes.map((type) => (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, issueType: type.id as IssueType })}
                          className={`p-4 rounded-xl border-2 transition-all text-left ${
                            formData.issueType === type.id
                              ? "border-ocean bg-ocean-light"
                              : "border-border bg-secondary/30 hover:border-ocean/50"
                          }`}
                        >
                          <span className="text-2xl mb-2 block">{type.icon}</span>
                          <p className="font-medium text-sm text-foreground">{type.label}</p>
                          <p className="text-xs text-muted-foreground">{type.description}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Severity */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Severity Level
                    </label>
                    <div className="flex gap-3">
                      {["low", "medium", "high"].map((level) => (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setFormData({ ...formData, severity: level as "low" | "medium" | "high" })}
                          className={`flex-1 py-3 rounded-xl border-2 font-medium capitalize transition-all ${
                            formData.severity === level
                              ? level === "low"
                                ? "border-status-safe bg-status-safe-bg text-status-safe"
                                : level === "medium"
                                ? "border-status-moderate bg-status-moderate-bg text-status-moderate"
                                : "border-status-critical bg-status-critical-bg text-status-critical"
                              : "border-border bg-secondary/30 hover:border-ocean/50 text-muted-foreground"
                          }`}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Additional Details (Optional)
                    </label>
                    <textarea
                      placeholder="Describe the issue in more detail..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:border-ocean focus:ring-2 focus:ring-ocean/20 outline-none transition-all resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="hero"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting || !formData.location}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Submit Report
                      </>
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Recent Reports */}
          <div className="space-y-6">
            <Card variant="glass">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Clock className="w-5 h-5 text-ocean" />
                  Recent Community Reports
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentReports.map((report, index) => (
                    <div
                      key={index}
                      className={`flex items-start gap-4 p-4 rounded-xl transition-colors ${
                        report.reportCount >= 3 
                          ? "bg-status-moderate-bg/50 border border-status-moderate/20" 
                          : "bg-secondary/50 hover:bg-secondary/80"
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full bg-ocean-light flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-ocean" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <p className="font-medium text-foreground truncate">{report.location}</p>
                          {report.verified && (
                            <CheckCircle className="w-4 h-4 text-status-safe flex-shrink-0" />
                          )}
                          {report.reportCount >= 3 && (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-status-moderate text-white font-medium">
                              {report.reportCount} reports
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{report.issue}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <p className="text-xs text-muted-foreground">{report.time}</p>
                          {report.isRecent && (
                            <span className="text-xs text-status-safe font-medium">• Fresh report</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Trust Indicator */}
                <div className="mt-4 p-3 rounded-lg bg-secondary/30 border border-border">
                  <p className="text-xs text-muted-foreground text-center">
                    <span className="font-medium text-foreground">How we validate:</span> Reports are weighted when 3+ users report the same issue within 24 hours
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card variant="glass" className="bg-ocean-light border-ocean/20">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-ocean flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Why Report?</h3>
                    <p className="text-sm text-muted-foreground">
                      Community reports help improve our AI predictions and alert neighbors 
                      about potential issues. Your contribution makes a real difference!
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityReporting;
