import Link from "next/link";
import { Building2 } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-stone-800 bg-stone-900 px-4 pb-8 pt-12 text-xs text-stone-300 sm:px-6 lg:px-8">
      <div className="mx-auto mb-8 grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-stone-800 to-indigo-950 text-emerald-400">
              <Building2 className="h-4 w-4" />
            </div>
            <span className="text-base font-bold tracking-tight text-white">
              Property AI Studio
            </span>
          </div>
          <p className="font-normal leading-relaxed text-stone-400">
            AI-powered natural language real estate search and client CRM
            platform.
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-bold uppercase tracking-wider text-white">
            Explore
          </h4>
          <ul className="space-y-2 text-stone-400">
            <li>
              <Link href="/properties" className="hover:text-white">
                Properties
              </Link>
            </li>
            <li>
              <Link href="/customer/dashboard" className="hover:text-white">
                Customer Dashboard
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-white">
                Login
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-bold uppercase tracking-wider text-white">
            Platform
          </h4>
          <ul className="space-y-2 text-stone-400">
            <li>Gemini AI Natural Search</li>
            <li>Agent CRM</li>
            <li>EMI Calculator</li>
            <li>Pipeline Analytics</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-bold uppercase tracking-wider text-white">
            Legal
          </h4>
          <ul className="space-y-2 text-stone-400">
            <li>
              <Link href="/about" className="hover:text-white">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
            <li>Terms of Service</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-7xl border-t border-stone-800 pt-6 text-stone-500">
        © {new Date().getFullYear()} Property AI Studio. All rights reserved.
      </div>
    </footer>
  );
}
