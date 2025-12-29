
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { VendorsSection } from './components/VendorsSection';
import { SpotsMapSection } from './components/SpotsMapSection';
import { MaterialAnalysisSection } from './components/MaterialAnalysisSection';
import { DonationSection } from './components/DonationSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <VendorsSection />
        <SpotsMapSection />
        <MaterialAnalysisSection />
        <DonationSection />
      </main>
      <Footer />
    </div>
  );
}