import { Link } from 'react-router-dom';
import { Wallet, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="bg-emerald-600 text-white p-2 rounded-lg">
                <Wallet size={24} />
              </div>
              <span className="font-bold text-xl text-white tracking-tight">Zaimer.skin</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Қазақстандағы онлайн микроқарыздар жөніндегі сенімді ақпараттық нұсқаулық. Біз сізге саналы қаржылық шешім қабылдауға көмектесетін түсінікті және ашық материал ұсынуға тырысамыз.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Жылдам сілтемелер</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-emerald-400 transition-colors">Басты бет</Link></li>
              <li><a href="/#about" className="hover:text-emerald-400 transition-colors">Zaimer туралы</a></li>
              <li><Link to="/blog" className="hover:text-emerald-400 transition-colors">Блог</Link></li>
              <li><Link to="/products" className="hover:text-emerald-400 transition-colors">Өнімдер мен қызметтер</Link></li>
              <li><a href="/#reviews" className="hover:text-emerald-400 transition-colors">Пікірлер</a></li>
              <li><a href="/#faq" className="hover:text-emerald-400 transition-colors">Жиі қойылатын сұрақтар</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Құқықтық ақпарат</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/legal/privacy-policy" className="hover:text-emerald-400 transition-colors">Құпиялылық саясаты</Link></li>
              <li><Link to="/legal/terms-and-conditions" className="hover:text-emerald-400 transition-colors">Пайдалану шарттары</Link></li>
              <li><Link to="/legal/disclaimer" className="hover:text-emerald-400 transition-colors">Жауапкершіліктен бас тарту</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Бізбен байланыс</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                <span>contact@zaimer.skin</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                <span>123 Financial District, Almaty, Kazakhstan, 050000</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500 text-center md:text-left">
            &copy; 2025 Zaimer.skin. Барлық құқық қорғалған. Бұл веб‑сайт тек ақпараттық мақсатта.
          </p>
          <div className="text-sm text-slate-500">
            Жауапты қарыз алуды насихаттау үшін әзірленген.
          </div>
        </div>
      </div>
    </footer>
  );
}
