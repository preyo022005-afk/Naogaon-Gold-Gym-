import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { GoalsSection } from './components/GoalsSection';
import { Equipment3DStudio } from './components/Equipment3DStudio';
import { MembershipSection } from './components/MembershipSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ContactSection } from './components/ContactSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F5F3EF]">
      <CustomCursor />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <FacilitiesSection />
        <GoalsSection />
        <Equipment3DStudio />
        <MembershipSection />
        <WhyChooseUsSection />
        <ContactSection />
        <FinalCtaAndFooter />
      </main>
    </div>
  );
}
