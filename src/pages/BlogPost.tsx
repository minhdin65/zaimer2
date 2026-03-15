import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';
import { ArrowLeft, Calendar, User, Clock } from 'lucide-react';

type Subheading = {
  title: string;
  content: string;
  image?: string;
  imageAlt?: string;
};

export default function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Article Not Found</h1>
          <p className="text-slate-600 mb-8">The article you are looking for does not exist or has been removed.</p>
          <Link to="/blog" className="inline-flex items-center gap-2 text-emerald-600 font-semibold hover:text-emerald-700">
            <ArrowLeft size={20} /> Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const readTime = 'readTime' in post ? (post as { readTime?: number }).readTime : 5;
  const heroImage = 'heroImage' in post ? (post as { heroImage?: string }).heroImage : null;
  const heroImageAlt = 'heroImageAlt' in post ? (post as { heroImageAlt?: string }).heroImageAlt : post.title;
  const subheadings = post.subheadings as Subheading[];

  return (
    <article className="bg-white min-h-screen py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/blog" className="inline-flex items-center gap-2 text-emerald-600 font-semibold hover:text-emerald-700 mb-12 transition-colors">
          <ArrowLeft size={20} /> Back to Blog
        </Link>

        <header className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight tracking-tight">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 border-b border-slate-100 pb-8">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-emerald-500" />
              <span>{post.date ? new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Published recently'}</span>
            </div>
            <div className="flex items-center gap-2">
              <User size={16} className="text-emerald-500" />
              <span>Zaimer.skin Editorial Team</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-emerald-500" />
              <span>{readTime} min read</span>
            </div>
          </div>
        </header>

        {heroImage && (
          <figure className="mb-12 -mx-4 sm:mx-0 rounded-2xl overflow-hidden border border-slate-200 shadow-lg">
            <img
              src={heroImage}
              alt={heroImageAlt}
              className="w-full h-auto object-cover aspect-[16/10]"
              referrerPolicy="no-referrer"
            />
          </figure>
        )}

        <div className="max-w-none">
          <p className="text-xl text-slate-600 leading-relaxed mb-12 font-medium">
            {post.intro}
          </p>

          {subheadings.map((section, index) => (
            <div key={index} className="mb-16">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-sm">
                  {index + 1}
                </span>
                {section.title}
              </h2>
              {section.image && (
                <figure className="my-8 rounded-xl overflow-hidden border border-slate-200 shadow-md">
                  <img
                    src={section.image}
                    alt={section.imageAlt || section.title}
                    className="w-full h-auto object-cover aspect-video"
                    referrerPolicy="no-referrer"
                  />
                </figure>
              )}
              <div className="text-slate-600 leading-relaxed space-y-4">
                {section.content.split(/\n\n+/).map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}

          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 mt-16">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Conclusion</h3>
            <p className="text-slate-600 leading-relaxed m-0">
              {post.conclusion}
            </p>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-100 text-center">
          <p className="text-sm text-slate-500">
            Disclaimer: This article is for informational purposes only and does not constitute financial advice. Always review official terms before making any financial decision. See our <Link to="/legal/disclaimer" className="text-emerald-600 hover:text-emerald-700 font-medium">Disclaimer</Link> for full details.
          </p>
        </div>
      </div>
    </article>
  );
}
