import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';
import { ArrowRight, BookOpen } from 'lucide-react';

export default function Blog() {
  return (
    <div className="bg-slate-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Қаржылық сауаттылық блогы</h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Онлайн микроқарыздардың қалай жұмыс істейтінін, жауапты қарыз алу кеңестерін білу үшін мақалаларды оқыңыз және Қазақстанда ақылды қаржылық шешімдер қабылдаңыз.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
              {'heroImage' in post && (post as { heroImage?: string }).heroImage ? (
                <Link to={`/blog/${post.id}`} className="block aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={(post as { heroImage: string }).heroImage}
                    alt={(post as { heroImageAlt?: string }).heroImageAlt || post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                </Link>
              ) : (
                <div className="aspect-[16/10] bg-emerald-50 flex items-center justify-center">
                  <BookOpen size={48} className="text-emerald-600/50" />
                </div>
              )}
              <div className="p-8 flex-grow">
                <h2 className="text-xl font-bold text-slate-900 mb-4 line-clamp-2 leading-snug">
                  <Link to={`/blog/${post.id}`} className="hover:text-emerald-600 transition-colors">
                    {post.title}
                  </Link>
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3">
                  {post.metaDescription}
                </p>
                <div className="flex items-center gap-4 text-slate-500 text-xs">
                  {'date' in post && post.date && (
                    <span>{new Date(post.date).toLocaleDateString('kk-KZ', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                  )}
                  {'readTime' in post && (post as { readTime?: number }).readTime && (
                    <span>{(post as { readTime: number }).readTime} мин оқу</span>
                  )}
                </div>
              </div>
              <div className="px-8 pb-8 mt-auto">
                <Link 
                  to={`/blog/${post.id}`} 
                  className="inline-flex items-center gap-2 text-emerald-600 font-semibold hover:text-emerald-700 transition-colors text-sm uppercase tracking-wider"
                >
                  Мақаланы оқу <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
