import { HeroSection } from './components/HeroSection';
import { MapSection } from './components/MapSection';
import { PassportSection } from './components/PassportSection';
import { CinemaSection } from './components/CinemaSection';
import { FinalSection } from './components/FinalSection';

export default function App() {
  return (
    <>
      <div className="noise" />
      <main className="font-sans antialiased">
        <HeroSection />
        <MapSection />
        <PassportSection />
        <CinemaSection />
        <FinalSection />
      </main>
    </>
  );
}
