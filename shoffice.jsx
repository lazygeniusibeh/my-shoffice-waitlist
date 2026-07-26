import React, { useState } from 'react';

// Official Google Play Store Badge
const GooglePlayBadge = () => (
  <svg width="200" height="60" viewBox="0 0 200 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="60" rx="8" fill="#000000"/>
    {/* Google Play Logo */}
    <g transform="translate(16, 12)">
      <path d="M14 0C6.27 0 0 6.27 0 14s6.27 14 14 14 14-6.27 14-14S21.73 0 14 0z" fill="url(#playGradient)"/>
      <path d="M5 7l10 10-10 10V7z" fill="#FFFFFF" opacity="0.8"/>
    </g>
    <defs>
      <linearGradient id="playGradient" x1="0" y1="0" x2="28" y2="28">
        <stop offset="0%" stopColor="#00D4FF"/>
        <stop offset="50%" stopColor="#FFD600"/>
        <stop offset="100%" stopColor="#FF6D00"/>
      </linearGradient>
    </defs>
    <text x="50" y="42" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="bold" fill="#FFFFFF">Google Play</text>
  </svg>
);

// Official App Store Badge
const AppStoreBadge = () => (
  <svg width="200" height="60" viewBox="0 0 200 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="60" rx="8" fill="#000000"/>
    {/* Apple Logo */}
    <g transform="translate(14, 10)">
      <path d="M20 0C8.95 0 0 8.95 0 20s8.95 20 20 20 20-8.95 20-20S31.05 0 20 0zm-2 28c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm8-14h-16v-2h16v2z" fill="#FFFFFF"/>
    </g>
    <text x="42" y="28" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="300" fill="#FFFFFF">Download on</text>
    <text x="42" y="44" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="600" fill="#FFFFFF">App Store</text>
  </svg>
);

const StoreIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 9l1.65 3.8a2 2 0 0 0 1.82 1.2h12.06a2 2 0 0 0 1.82-1.2L21 9M3 9h18M3 9c0-1 .5-3 2-3h14c1.5 0 2 2 2 3M9 9v11M15 9v11" />
  </svg>
);

const UsersIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const ZapIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const TrendingUpIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 17" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);

export default function Shoffice() {
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [activeTab, setActiveTab] = useState('waitlist');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const cities = ['Awka', 'Onitsha', 'Enugu', 'Aba', 'Kano', 'Ibadan', 'Ilorin', 'Benin City', 'Port Harcourt', 'Jos', 'Owerri', 'Warri', 'Kaduna'];

  const [formState, setFormState] = useState({
    investorName: '',
    investorEmail: '',
    investorOrg: '',
    investorInterest: '',
    investorMessage: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !city) return;
    setIsSubmitting(true);
    
    try {
      const response = await fetch('https://formspree.io/f/xwvgwjlk', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          city: city,
          type: 'waitlist'
        })
      });
      
      if (response.ok) {
        setSubmitted(true);
        setEmail('');
        setCity('');
        setTimeout(() => setSubmitted(false), 4000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Error submitting form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInvestorSubmit = async (e) => {
    e.preventDefault();
    if (!formState.investorName || !formState.investorEmail) return;
    setIsSubmitting(true);
    
    try {
      const response = await fetch('https://formspree.io/f/xrenovpb', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formState.investorName,
          email: formState.investorEmail,
          organization: formState.investorOrg,
          interest: formState.investorInterest,
          message: formState.investorMessage,
          type: 'investor'
        })
      });
      
      if (response.ok) {
        setSubmitted(true);
        setFormState({
          investorName: '',
          investorEmail: '',
          investorOrg: '',
          investorInterest: '',
          investorMessage: ''
        });
        setTimeout(() => setSubmitted(false), 4000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Error submitting form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 bg-white/95 backdrop-blur border-b border-slate-100 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-semibold tracking-tight">Shoffice</div>
          <div className="flex gap-8">
            <button onClick={() => setActiveTab('waitlist')} className={`text-sm font-medium transition-colors ${activeTab === 'waitlist' ? 'text-slate-900' : 'text-slate-500'}`}>
              Waitlist
            </button>
            <button onClick={() => setActiveTab('invest')} className={`text-sm font-medium transition-colors ${activeTab === 'invest' ? 'text-slate-900' : 'text-slate-500'}`}>
              Investors
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-20 pb-16 px-6 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-4 px-3 py-1 bg-orange-50 border border-orange-200 rounded-full">
            <span className="text-xs font-medium text-orange-700">Coming to your city</span>
          </div>
          
          <h1 className="text-5xl font-semibold tracking-tight mb-6 leading-tight">
            Discover businesses <br/>
            <span className="text-orange-600">in your city</span>
          </h1>
          
          <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
            Skip the wait. Skip the Lagos sellers. Find what you need within kilometers of your home.
          </p>
        </div>
      </section>

      {/* Problems */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-semibold mb-12 text-center">The problem</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600">
                <StoreIcon />
              </div>
              <h3 className="text-lg font-semibold">Invisible shops</h3>
              <p className="text-slate-600 text-sm">Great businesses in your city are invisible online. Algorithms favor Lagos. You never find them.</p>
            </div>

            <div className="space-y-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600">
                <ZapIcon />
              </div>
              <h3 className="text-lg font-semibold">Slow shipping</h3>
              <p className="text-slate-600 text-sm">2 weeks for a toothbrush. Same price from someone 2km away, but you don't know they exist.</p>
            </div>

            <div className="space-y-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600">
                <UsersIcon />
              </div>
              <h3 className="text-lg font-semibold">No trust</h3>
              <p className="text-slate-600 text-sm">Verified businesses with real documents. Rated by your community. No scammers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-semibold mb-12 text-center">How it works</h2>
          
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-orange-600 text-white flex items-center justify-center font-semibold text-sm">1</div>
              <div>
                <h3 className="font-semibold mb-2">Browse verified businesses</h3>
                <p className="text-slate-600 text-sm">Every seller is verified. See their location on the map. Find what's near you.</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-orange-600 text-white flex items-center justify-center font-semibold text-sm">2</div>
              <div>
                <h3 className="font-semibold mb-2">Smart search + city ratings</h3>
                <p className="text-slate-600 text-sm">Search "best tailor in Awka." AI helps you find exactly what you need, rated by locals.</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-orange-600 text-white flex items-center justify-center font-semibold text-sm">3</div>
              <div>
                <h3 className="font-semibold mb-2">Connect directly</h3>
                <p className="text-slate-600 text-sm">Message on WhatsApp or browse their store. You control everything. No middleman.</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-orange-600 text-white flex items-center justify-center font-semibold text-sm">4</div>
              <div>
                <h3 className="font-semibold mb-2">Follow local feeds</h3>
                <p className="text-slate-600 text-sm">Businesses post daily. New arrivals, stock, pictures. Real updates from real sellers.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      {activeTab === 'waitlist' && (
        <section className="py-20 px-6 bg-white">
          <div className="max-w-lg mx-auto">
            <h2 className="text-3xl font-semibold mb-6 text-center">Join the waitlist</h2>
            <p className="text-slate-600 text-center mb-8">Get early access when we launch in your city.</p>

            {submitted && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-center">
                <p className="text-green-800 text-sm font-medium">✓ You're on the list for {city}!</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Your city</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                >
                  <option value="">Select city</option>
                  {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Adding...' : 'Join waitlist'}
              </button>
            </form>

            <p className="text-center text-xs text-slate-500 mt-6">No spam. Only updates for your city.</p>
          </div>
        </section>
      )}

      {activeTab === 'invest' && (
        <section className="py-20 px-6 bg-slate-50">
          <div className="max-w-lg mx-auto">
            <h2 className="text-3xl font-semibold mb-6">Partner with us</h2>
            <p className="text-slate-600 mb-8">Shoffice connects secondary cities. Billions in untapped economic value. Millions of undigitized businesses.</p>

            <div className="space-y-4 mb-10">
              <div className="flex gap-3">
                <div className="text-orange-600 flex-shrink-0 pt-1">
                  <TrendingUpIcon />
                </div>
                <div>
                  <p className="font-medium text-sm mb-1">Multi-city marketplace</p>
                  <p className="text-slate-600 text-sm">Launch city-by-city. Proven unit economics. Ready to scale.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="text-orange-600 flex-shrink-0 pt-1">
                  <StoreIcon />
                </div>
                <div>
                  <p className="font-medium text-sm mb-1">Huge supply-side</p>
                  <p className="text-slate-600 text-sm">Millions of businesses waiting to be digitized. No cold start problem.</p>
                </div>
              </div>
            </div>

            {submitted && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-center">
                <p className="text-green-800 text-sm font-medium">✓ We've received your inquiry. We'll get back to you within 48 hours.</p>
              </div>
            )}

            <form onSubmit={handleInvestorSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formState.investorName}
                  onChange={(e) => setFormState({...formState, investorName: e.target.value})}
                  placeholder="Your name" 
                  required 
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600" 
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formState.investorEmail}
                  onChange={(e) => setFormState({...formState, investorEmail: e.target.value})}
                  placeholder="your@email.com" 
                  required 
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600" 
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Organization</label>
                <input 
                  type="text" 
                  name="organization" 
                  value={formState.investorOrg}
                  onChange={(e) => setFormState({...formState, investorOrg: e.target.value})}
                  placeholder="Your firm/fund" 
                  required 
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600" 
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Interest</label>
                <select 
                  name="interest" 
                  value={formState.investorInterest}
                  onChange={(e) => setFormState({...formState, investorInterest: e.target.value})}
                  required 
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                >
                  <option value="">Select</option>
                  <option value="Series funding">Series funding</option>
                  <option value="Strategic partnership">Strategic partnership</option>
                  <option value="Integration">Integration</option>
                </select>
              </div>

              <textarea 
                name="message" 
                value={formState.investorMessage}
                onChange={(e) => setFormState({...formState, investorMessage: e.target.value})}
                placeholder="Tell us about your interest..." 
                rows="4" 
                required 
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600 resize-none" 
              />

              <button 
                type="submit" 
                disabled={isSubmitting} 
                className="w-full py-3 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send inquiry'}
              </button>
            </form>

            <p className="text-center text-xs text-slate-500 mt-6">We'll review and get back to you within 48 hours.</p>
          </div>
        </section>
      )}

      {/* Download Section */}
      <section className="py-16 px-6 bg-white border-t border-slate-100">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-2xl font-semibold mb-8">Download Shoffice</h3>
          <div className="flex gap-6 justify-center flex-col md:flex-row items-center">
            <button className="hover:opacity-90 transition-opacity">
              <GooglePlayBadge />
            </button>
            <button className="hover:opacity-90 transition-opacity">
              <AppStoreBadge />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-10 px-6">
        <div className="max-w-6xl mx-auto text-center text-sm">
          <p className="mb-4">© 2026 Shoffice. Supporting African commerce, city by city.</p>
          <p className="text-slate-500">Building the Google My Business that actually works in Nigeria.</p>
        </div>
      </footer>
    </div>
  );
}
