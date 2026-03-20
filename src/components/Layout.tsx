import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, MapPin, Phone, Mail, Facebook, Instagram, Youtube } from 'lucide-react';
import { useState, useEffect } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Início', path: '/' },
    { name: 'Programação', path: '/programacao' },
    { name: 'Ateliês e Trilhas', path: '/cursos' },
    { name: 'Galeria', path: '/galeria' },
    { name: 'Notícias', path: '/noticias' },
    { name: 'Sobre Iguape', path: '/sobre' },
    { name: 'Como Chegar', path: '/como-chegar' },
    { name: 'Contato', path: '/contato' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-slate-50">
      {/* Top Utility Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 sm:px-6 lg:px-8 border-t-4 border-fabrica-gradient">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> R. XV de Novembro, 522 - Centro Histórico, Iguape - SP</span>
            <span className="hidden sm:flex items-center gap-1"><Phone className="w-3 h-3" /> (13) 3841-4004</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Terça a Sexta: 9h às 19h | Sáb: 9h às 17h | Dom: Conforme programação</span>
            <div className="flex items-center gap-2">
              <a href="#" className="hover:text-white transition-colors"><Facebook className="w-3 h-3" /></a>
              <a href="#" className="hover:text-white transition-colors"><Instagram className="w-3 h-3" /></a>
              <a href="#" className="hover:text-white transition-colors"><Youtube className="w-3 h-3" /></a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center h-full">
              <Link to="/" className="flex items-center h-full py-2">
                <img 
                  src="https://lh3.googleusercontent.com/d/1gYHj6uGA7n1Qp0UpAHk24HeFfXC63dBD" 
                  alt="Fábrica de Cultura Iguape" 
                  className="h-full w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </Link>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    isActive(link.path)
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              >
                <span className="sr-only">Abrir menu principal</span>
                {isMobileMenuOpen ? (
                  <X className="block h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="block h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "block px-3 py-2 rounded-md text-base font-medium",
                    isActive(link.path)
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 border-t-4 border-fabrica-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center mb-6 bg-white p-4 rounded-2xl inline-flex">
                <img 
                  src="https://lh3.googleusercontent.com/d/1gYHj6uGA7n1Qp0UpAHk24HeFfXC63dBD" 
                  alt="Fábrica de Cultura Iguape" 
                  className="w-full max-w-[240px] h-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-sm text-slate-400 mb-4">
                A cultura vive em Iguape. Descubra cursos, oficinas, eventos e experiências para participar gratuitamente.
              </p>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Institucional</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/sobre" className="hover:text-blue-400 transition-colors">Sobre a Unidade</Link></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Transparência</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Ouvidoria</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">SIC</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Serviços</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/programacao" className="hover:text-blue-400 transition-colors">Programação</Link></li>
                <li><Link to="/cursos" className="hover:text-blue-400 transition-colors">Cursos e Oficinas</Link></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Imprensa e Parcerias</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Trabalhe Conosco</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Contato</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-blue-500 shrink-0" />
                  <span>R. XV de Novembro, 522<br/>Centro Histórico, Iguape - SP</span>
                </li>
                <li className="flex items-center gap-2 mt-2">
                  <Phone className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>(13) 3841-4004</span>
                </li>
                <li className="flex items-center gap-2 mt-2">
                  <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>contato@fabricadecultura.org.br</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p>
              &copy; {new Date().getFullYear()} Fábrica de Cultura Iguape. Todos os direitos reservados. 
              {" "}Desenvolvido por <a href="https://nandosilvadev.site" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">Nando Silva</a>.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-white transition-colors">Mapa do Site</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
