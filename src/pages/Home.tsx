import { CheckCircle2, AlertCircle, ShieldCheck, Clock, Smartphone, CreditCard, UserCheck, Banknote } from 'lucide-react';
import { Link } from 'react-router-dom';
import { reviews } from '../data/reviews';
import { faqs } from '../data/faqs';
import { useState } from 'react';

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [loanAmount, setLoanAmount] = useState<number>(100000);
  const [loanDuration, setLoanDuration] = useState<number>(15);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Simple informational calculation (e.g., 0.23% daily interest rate as an example)
  const dailyInterestRate = 0.0023;
  const estimatedRepayment = loanAmount + (loanAmount * dailyInterestRate * loanDuration);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white pt-20 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-2xl">
              <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/20 text-emerald-300 text-sm font-semibold tracking-wider uppercase mb-6 border border-emerald-500/30">
                Informational Guide
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
                Navigate Online Microloans in Kazakhstan
              </h1>
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                Discover how Zaimer.skin provides accessible, short-term financial solutions. Learn about the application process, requirements, and how to borrow responsibly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="#about" 
                  className="inline-flex justify-center items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-semibold transition-all backdrop-blur-sm"
                >
                  Learn More
                </a>
              </div>
              <p className="mt-6 text-sm text-slate-400 flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-500" />
                Transparent conditions. Subject to eligibility.
              </p>
            </div>
            <div className="hidden lg:block relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-transparent rounded-3xl blur-3xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=2070&auto=format&fit=crop" 
                alt="Financial planning and online banking" 
                className="rounded-3xl shadow-2xl relative z-10 border border-white/10"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges Section */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2 font-bold text-slate-800 text-xl">
              <ShieldCheck className="text-emerald-600" /> Secure SSL
            </div>
            <div className="flex items-center gap-2 font-bold text-slate-800 text-xl">
              <UserCheck className="text-emerald-600" /> Verified Users
            </div>
            <div className="flex items-center gap-2 font-bold text-slate-800 text-xl">
              <Clock className="text-emerald-600" /> 24/7 Service
            </div>
          </div>
        </div>
      </section>

      {/* Section A: What is Zaimer? */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">What is Zaimer.skin?</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Zaimer.skin is a prominent online micro-lending platform operating in Kazakhstan. It is designed to offer short-term financial assistance to individuals facing temporary cash flow gaps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <Smartphone size={28} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Fully Online Process</h3>
              <p className="text-slate-600 leading-relaxed">
                The entire process, from application to receiving funds, is conducted online. This eliminates the need for physical branch visits, making it accessible from anywhere with an internet connection.
              </p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <Clock size={28} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Short-Term Focus</h3>
              <p className="text-slate-600 leading-relaxed">
                These microloans are intended for short durations, typically a few weeks. They are not designed for long-term financial planning or large purchases, but rather for urgent, unexpected expenses.
              </p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Responsible Borrowing</h3>
              <p className="text-slate-600 leading-relaxed">
                While accessible, it is crucial to borrow responsibly. Understand the interest rates, ensure you have a clear repayment plan, and only borrow what you strictly need to cover the immediate shortfall.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section B: How Zaimer Works */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">How the Process Works</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Applying for a loan on Zaimer.skin involves a structured, step-by-step process designed to verify identity and assess eligibility efficiently.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -z-10 -translate-y-1/2"></div>
            
            {[
              { icon: <UserCheck size={24} />, title: "1. Create Account", desc: "Register with your phone number and basic details." },
              { icon: <CreditCard size={24} />, title: "2. Fill Application", desc: "Provide necessary personal and financial information." },
              { icon: <ShieldCheck size={24} />, title: "3. Verification", desc: "Verify your identity using your national ID document." },
              { icon: <Banknote size={24} />, title: "4. Receive Funds", desc: "If approved, funds are transferred to your bank card." }
            ].map((step, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 relative z-10 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-slate-900 text-white rounded-full flex items-center justify-center mb-6 shadow-md border-4 border-white">
                  {step.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Loan Calculator Widget */}
      <section id="calculator" className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-5"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Loan Estimator</h2>
            <p className="text-slate-400">Estimate your potential repayment amount. Note: This is an informational tool only. Actual terms are provided by the lender.</p>
          </div>
          
          <div className="bg-slate-800 rounded-3xl p-8 md:p-12 border border-slate-700 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-slate-300">Loan Amount (KZT)</label>
                    <span className="text-emerald-400 font-bold">{loanAmount.toLocaleString()} ₸</span>
                  </div>
                  <input 
                    type="range" 
                    min="10000" 
                    max="170000" 
                    step="1000"
                    value={loanAmount} 
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500" 
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-2">
                    <span>10,000 ₸</span>
                    <span>170,000 ₸</span>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-slate-300">Duration (Days)</label>
                    <span className="text-emerald-400 font-bold">{loanDuration} Days</span>
                  </div>
                  <input 
                    type="range" 
                    min="5" 
                    max="30" 
                    step="1"
                    value={loanDuration} 
                    onChange={(e) => setLoanDuration(Number(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500" 
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-2">
                    <span>5 Days</span>
                    <span>30 Days</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-900 rounded-2xl p-8 border border-slate-700 flex flex-col justify-center">
                <div>
                  <p className="text-sm text-slate-400 mb-1">Estimated Repayment</p>
                  <p className="text-4xl font-bold text-white">~{Math.round(estimatedRepayment).toLocaleString()} ₸</p>
                  <p className="text-xs text-amber-400 mt-2 flex items-center gap-1"><AlertCircle size={12} /> Assumes standard daily interest rate. For informational purposes only.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section C: Advantages and Considerations */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Advantages */}
            <div className="bg-emerald-50 rounded-3xl p-10 border border-emerald-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <CheckCircle2 className="text-emerald-600" size={32} />
                Advantages of the Service
              </h3>
              <ul className="space-y-6">
                {[
                  { title: "Online Application", desc: "Apply from anywhere without visiting a physical branch." },
                  { title: "Simple Process", desc: "User-friendly interface designed for straightforward navigation." },
                  { title: "Flexible Amounts", desc: "Choose the specific amount you need within the allowed limits." },
                  { title: "Transparent Conditions", desc: "Clear display of terms, interest rates, and total repayment amounts before agreement." }
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <div className="mt-1 bg-emerald-200/50 p-1 rounded-full text-emerald-700">
                      <CheckCircle2 size={16} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">{item.title}</h4>
                      <p className="text-slate-600 text-sm mt-1">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Considerations */}
            <div className="bg-amber-50 rounded-3xl p-10 border border-amber-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <AlertCircle className="text-amber-600" size={32} />
                Important Considerations
              </h3>
              <ul className="space-y-6">
                {[
                  { title: "Interest Rates", desc: "Short-term microloans typically carry higher interest rates compared to traditional bank loans." },
                  { title: "Repayment Responsibility", desc: "Failing to repay on time can lead to significant late fees and negatively impact your credit score." },
                  { title: "Eligibility Requirements", desc: "Approval is not guaranteed. You must meet specific criteria regarding age, citizenship, and financial history." },
                  { title: "Not for Long-Term Needs", desc: "These services should only be used for temporary emergencies, not as a continuous financial strategy." }
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <div className="mt-1 bg-amber-200/50 p-1 rounded-full text-amber-700">
                      <AlertCircle size={16} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">{item.title}</h4>
                      <p className="text-slate-600 text-sm mt-1">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* User Reviews Section */}
      <section id="reviews" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">User Experiences</h2>
            <p className="text-lg text-slate-400 leading-relaxed">
              Read realistic and balanced reviews from individuals who have used the Zaimer.skin platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <div key={review.id} className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className={`w-5 h-5 ${i < review.rating ? 'text-amber-400' : 'text-slate-600'}`} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-6 italic">"{review.summary}"</p>
                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center font-bold text-slate-300">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{review.name}</div>
                    <div className="text-xs text-slate-400">{review.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h2>
            <p className="text-lg text-slate-600">
              Clear and responsible answers to common questions about online microloans.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all duration-200">
                <button
                  className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                  onClick={() => toggleFaq(index)}
                >
                  <span className="font-semibold text-slate-900 pr-8">{faq.question}</span>
                  <span className={`transform transition-transform duration-200 text-emerald-600 ${openFaq === index ? 'rotate-180' : ''}`}>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>
                <div 
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                    openFaq === index ? 'max-h-96 pb-5 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-slate-600 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Ready to Learn More?</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            This website is for informational purposes only. Always review official terms and conditions before making any financial decision. See our <Link to="/legal/disclaimer" className="text-emerald-600 hover:text-emerald-700 font-medium">Disclaimer</Link> for full details.
          </p>
        </div>
      </section>
    </div>
  );
}
