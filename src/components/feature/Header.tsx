
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (section: string) => {
    if (section === 'sorteos') {
      navigate('/sorteos');
      // Scroll to top when navigating to sorteos page
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    } else if (location.pathname === '/') {
      // Si estamos en la página de inicio, hacer scroll a la sección
      const element = document.getElementById(section);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Si estamos en otra página, ir a inicio y luego a la sección
      navigate('/', { state: { scrollTo: section } });
      // Scroll to top first, then to section
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => {
          const element = document.getElementById(section);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 200);
      }, 100);
    }
    setIsMenuOpen(false);
  };

  const handleLogoClick = () => {
    navigate('/');
    // Always scroll to top when clicking logo
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div 
              className="flex items-center space-x-2 cursor-pointer"
              onClick={handleLogoClick}
            >
              <img 
                src="https://static.readdy.ai/image/2d8922a617b4283fedb889b9400131db/02eb8c0db151a2647ed5622351d6b936.png" 
                alt="Gasoleña Logo" 
                className="h-20 w-auto object-contain"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => handleNavigation('inicio')} 
              className="text-gray-700 hover:text-black font-medium transition-colors cursor-pointer"
            >
              Inicio
            </button>
            <button 
              onClick={() => handleNavigation('servicios')} 
              className="text-gray-700 hover:text-black font-medium transition-colors cursor-pointer"
            >
              Servicios
            </button>
            <button 
              onClick={() => handleNavigation('sorteos')} 
              className="text-gray-700 hover:text-black font-medium transition-colors cursor-pointer"
            >
              Sorteos
            </button>
            <button 
              onClick={() => handleNavigation('nosotros')} 
              className="text-gray-700 hover:text-black font-medium transition-colors cursor-pointer"
            >
              Nosotros
            </button>
            <button 
              onClick={() => handleNavigation('contacto')} 
              className="text-gray-700 hover:text-black font-medium transition-colors cursor-pointer"
            >
              Contacto
            </button>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <a 
              href="https://wa.link/yb26xa"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-2 rounded-lg font-medium hover:from-orange-600 hover:to-orange-700 transition-all whitespace-nowrap cursor-pointer"
            >
              Solicitar Servicio
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-black cursor-pointer"
            >
              <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-xl`}></i>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => handleNavigation('inicio')} 
                className="text-gray-700 hover:text-black font-medium cursor-pointer text-left"
              >
                Inicio
              </button>
              <button 
                onClick={() => handleNavigation('servicios')} 
                className="text-gray-700 hover:text-black font-medium cursor-pointer text-left"
              >
                Servicios
              </button>
              <button 
                onClick={() => handleNavigation('sorteos')} 
                className="text-gray-700 hover:text-black font-medium cursor-pointer text-left"
              >
                Sorteos
              </button>
              <button 
                onClick={() => handleNavigation('nosotros')} 
                className="text-gray-700 hover:text-black font-medium cursor-pointer text-left"
              >
                Nosotros
              </button>
              <button 
                onClick={() => handleNavigation('contacto')} 
                className="text-gray-700 hover:text-black font-medium cursor-pointer text-left"
              >
                Contacto
              </button>
              <a 
                href="https://wa.link/yb26xa"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-2 rounded-lg font-medium hover:from-orange-600 hover:to-orange-700 transition-all text-left cursor-pointer whitespace-nowrap"
              >
                Solicitar Servicio
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
