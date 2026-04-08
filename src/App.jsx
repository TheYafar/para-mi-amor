import HeroSection from './components/HeroSection';
import CuteMessages from './components/CuteMessages';
import LoveLetter from './components/LoveLetter';

function App() {
  return (
    <main className="w-full relative">
      <HeroSection />
      <CuteMessages />
      <LoveLetter />
      
      {/* Footer minimalista */}
      <footer className="text-center py-6 text-rose-400 font-sans text-sm pb-10">
        Hecho con ♥️ a través de la distancia, para ti.
      </footer>
    </main>
  );
}

export default App;
