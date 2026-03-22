import { Link } from 'react-router-dom';
import { Menu, X, Wallet } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-emerald-600 text-white p-2 rounded-lg">
                <Wallet size={24} />
              </div>
              <span className="font-bold text-xl text-slate-800 tracking-tight">Zaimer.skin</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            <Link to="/" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Басты бет</Link>
            <a href="/#about" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Zaimer туралы</a>
            <Link to="/blog" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Блог</Link>
            <Link to="/products" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Өнімдер мен қызметтер</Link>
            <a href="/#reviews" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Пікірлер</a>
            <a href="/#faq" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Жиі қойылатын сұрақтар</a>
            <a href="#contact" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Байланыс</a>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-slate-600 hover:text-slate-900 focus:outline-none p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-emerald-600 hover:bg-slate-50">Басты бет</Link>
            <a href="/#about" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-emerald-600 hover:bg-slate-50">Zaimer туралы</a>
            <Link to="/blog" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-emerald-600 hover:bg-slate-50">Блог</Link>
            <Link to="/products" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-emerald-600 hover:bg-slate-50">Өнімдер мен қызметтер</Link>
            <a href="/#reviews" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-emerald-600 hover:bg-slate-50">Пікірлер</a>
            <a href="/#faq" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-emerald-600 hover:bg-slate-50">Жиі қойылатын сұрақтар</a>
            <a href="#contact" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-emerald-600 hover:bg-slate-50">Байланыс</a>
          </div>
        </div>
      )}
    </header>
  );
}
