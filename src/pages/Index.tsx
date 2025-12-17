import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import WaterRiskDashboard from "@/components/WaterRiskDashboard";
import AIPredictionPanel from "@/components/AIPredictionPanel";
import CommunityReporting from "@/components/CommunityReporting";
import RecommendationsSection from "@/components/RecommendationsSection";
import DataTransparencyPanel from "@/components/DataTransparencyPanel";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <WaterRiskDashboard />
        <AIPredictionPanel />
        <CommunityReporting />
        <RecommendationsSection />
        <DataTransparencyPanel />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
