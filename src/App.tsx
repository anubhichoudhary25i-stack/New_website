import { useState } from 'react';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ClientWorkSection } from './sections/ClientWorkSection';
import { HatsSection } from './sections/HatsSection';
import { ToolsSection } from './sections/ToolsSection';
import { TestimonialsSection } from './sections/TestimonialsSection';
import { ContactModal } from './components/ContactModal';

export function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <main className="bg-[#0C0C0C]" style={{ overflowX: 'clip' }}>
      <HeroSection onContactClick={() => setContactOpen(true)} />
      <AboutSection onContactClick={() => setContactOpen(true)} />
      <ClientWorkSection />
      <HatsSection />
      <ToolsSection />
      <TestimonialsSection onContactClick={() => setContactOpen(true)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </main>
  );
}

export default App;
