import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { CheckCircle2, Calculator, BookOpen, Wallet, ArrowRight } from 'lucide-react';

const categoryIcons: Record<string, React.ReactNode> = {
  loan: <Wallet size={24} />,
  tool: <Calculator size={24} />,
  education: <BookOpen size={24} />
};

const categoryLabels: Record<string, string> = {
  loan: 'Loan product',
  tool: 'Tool',
  education: 'Education'
};

export default function Products() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-slate-900 text-white pt-20 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/20 text-emerald-300 text-sm font-semibold tracking-wider uppercase mb-6 border border-emerald-500/30">
              Products & Services
            </span>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-6">
              Financial solutions for your needs
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed">
              Explore our range of products and services: from short-term microloans to tools and guides that help you borrow responsibly and make informed decisions.
            </p>
          </div>
        </div>
      </section>

      {/* Products grid */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <article
                key={product.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium">
                      {categoryIcons[product.category]}
                      {categoryLabels[product.category]}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 mb-2">{product.name}</h2>
                  <p className="text-slate-600 text-sm mb-6 line-clamp-2">{product.shortDescription}</p>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
                    {product.description}
                  </p>
                  <ul className="space-y-2 mb-8">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                        <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-3">
                    {product.category === 'tool' && product.id === 'loan-calculator' && (
                      <a
                        href="/#calculator"
                        className="inline-flex items-center gap-2 text-emerald-600 font-semibold hover:text-emerald-700 transition-colors text-sm"
                      >
                        Use calculator <ArrowRight size={16} />
                      </a>
                    )}
                    {product.category === 'education' && (
                      <Link
                        to="/blog"
                        className="inline-flex items-center gap-2 text-emerald-600 font-semibold hover:text-emerald-700 transition-colors text-sm"
                      >
                        Read articles <ArrowRight size={16} />
                      </Link>
                    )}
                    <a
                      href="/#contact"
                      className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium transition-colors text-sm"
                    >
                      Contact us
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Need more information?</h2>
          <p className="text-slate-600 mb-8">
            Our content is for informational purposes only. For product details, eligibility, and terms, please refer to official sources or contact us with your questions.
          </p>
          <a
            href="/#contact"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-semibold transition-colors"
          >
            Get in touch
          </a>
        </div>
      </section>
    </div>
  );
}
