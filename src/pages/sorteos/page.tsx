
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import SorteosHero from './components/SorteosHero';
import SorteosActivos from './components/SorteosActivos';
import SorteosFinalizados from './components/SorteosFinalizados';

export default function Sorteos() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Header />
      <main>
        <SorteosHero />
        <SorteosActivos />
        <SorteosFinalizados />
      </main>
      <Footer />
    </div>
  );
}
