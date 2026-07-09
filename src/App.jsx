import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DashboardSection from "./components/DashboardSection";
import AnalysisSection from "./components/AnalysisSection";
import HotelInsight from "./components/HoteIInsight";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";


function App() {

  return (

    <div className="scroll-smooth overflow-x-hidden">

      <Navbar />

      <Hero />

      <DashboardSection />

      <AnalysisSection />

      <HotelInsight />

      <AboutSection />

      <Footer />

    </div>

  );

}


export default App;