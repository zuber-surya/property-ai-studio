import React from 'react';
import { Building2, Sparkles, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 border-t border-stone-800 pt-12 pb-8 px-4 sm:px-6 lg:px-8 mt-16 text-xs">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        
        {/* Brand */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-stone-800 to-indigo-950 flex items-center justify-center text-emerald-400">
              <Building2 className="w-4 h-4" />
            </div>
            <span className="font-bold text-base text-white tracking-tight">
              EstateIntelligence
            </span>
          </div>
          <p className="text-stone-400 leading-relaxed font-normal">
            AI-powered natural language real estate search and client CRM platform.
          </p>
        </div>

        {/* Markets */}
        <div>
          <h4 className="font-bold text-white uppercase tracking-wider mb-3">Key Markets</h4>
          <ul className="space-y-2 text-stone-400">
            <li>Miami & Biscayne Bay, FL</li>
            <li>Palo Alto & Silicon Valley, CA</li>
            <li>Austin Tech Corridor, TX</li>
            <li>Bangalore Outer Ring Road, India</li>
            <li>Chelsea & Manhattan, NY</li>
          </ul>
        </div>

        {/* Platform */}
        <div>
          <h4 className="font-bold text-white uppercase tracking-wider mb-3">Platform Features</h4>
          <ul className="space-y-2 text-stone-400">
            <li>Gemini AI Natural Search</li>
            <li>PropVista Agent CRM</li>
            <li>Interactive EMI Calculator</li>
            <li>Verified Title Listings</li>
            <li>Client Pipeline Analytics</li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="font-bold text-white uppercase tracking-wider mb-3">Compliance & Privacy</h4>
          <ul className="space-y-2 text-stone-400">
            <li>Equal Housing Opportunity</li>
            <li>Terms of Service</li>
            <li>Privacy Policy</li>
            <li>Broker Disclosure</li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-stone-500 text-[11px]">
        <p>© 2026 EstateIntelligence CRM. All rights reserved.</p>
        <div className="flex items-center gap-1">
          <span>Powered by Gemini 3.6 Flash & Google Cloud Studio</span>
        </div>
      </div>
    </footer>
  );
};
