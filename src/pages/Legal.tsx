import { useParams, Link } from 'react-router-dom';
import { legalPages } from '../data/legal';
import { ArrowLeft, Shield } from 'lucide-react';

type LegalPageKey = keyof typeof legalPages;

export default function Legal() {
  const { pageId } = useParams<{ pageId: string }>();
  
  // Map URL slugs to keys in our data object
  const slugToKey: Record<string, LegalPageKey> = {
    'privacy-policy': 'privacyPolicy',
    'terms-and-conditions': 'termsAndConditions',
    'disclaimer': 'disclaimer'
  };

  const key = pageId ? slugToKey[pageId] : null;
  const pageData = key ? legalPages[key] : null;

  if (!pageData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Page Not Found</h1>
          <p className="text-slate-600 mb-8">The legal document you are looking for does not exist.</p>
          <Link to="/" className="inline-flex items-center gap-2 text-emerald-600 font-semibold hover:text-emerald-700">
            <ArrowLeft size={20} /> Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 md:p-12">
          <div className="flex items-center gap-4 mb-12 pb-8 border-b border-slate-100">
            <div className="w-16 h-16 bg-slate-100 text-slate-700 rounded-2xl flex items-center justify-center">
              <Shield size={32} />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                {pageData.title}
              </h1>
              <p className="text-slate-500 mt-2">Last updated: {'lastUpdated' in pageData ? (pageData as { lastUpdated?: string }).lastUpdated : 'January 2025'}</p>
            </div>
          </div>

          <div 
            className="legal-content"
            dangerouslySetInnerHTML={{ __html: pageData.content }}
          />
        </div>
      </div>
    </div>
  );
}
