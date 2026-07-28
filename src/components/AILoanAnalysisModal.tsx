import React, { useState, useEffect } from 'react';
import { Property, AILoanAnalysis } from '../types';
import { X, Sparkles, Calculator, CheckCircle2, AlertTriangle, ShieldCheck, RefreshCw } from 'lucide-react';

interface AILoanAnalysisModalProps {
  property: Property | null;
  downPayment: number;
  interestRate: number;
  tenureYears: number;
  isOpen: boolean;
  onClose: () => void;
}

export const AILoanAnalysisModal: React.FC<AILoanAnalysisModalProps> = ({
  property,
  downPayment,
  interestRate,
  tenureYears,
  isOpen,
  onClose,
}) => {
  const [analysis, setAnalysis] = useState<AILoanAnalysis | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && property) {
      setLoading(true);
      fetch('/api/loan-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propertyTitle: property.title,
          price: property.price,
          downPayment,
          interestRate,
          tenureYears,
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.analysis) {
            setAnalysis(data.analysis);
          }
        })
        .catch((err) => {
          console.error('AI loan analysis error:', err);
        })
        .finally(() => setLoading(false));
    }
  }, [isOpen, property, downPayment, interestRate, tenureYears]);

  if (!isOpen || !property) return null;

  return (
    <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-stone-200 animate-in zoom-in-95 duration-200 space-y-5">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-stone-100">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-tr from-indigo-900 to-stone-900 text-indigo-300 rounded-xl shadow-xs">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-base font-bold text-stone-900">AI Loan & EMI Financial Breakdown</h3>
              <p className="text-xs text-stone-500">Gemini Mortage Intelligence</p>
            </div>
          </div>

          <button onClick={onClose} className="text-stone-400 hover:text-stone-800 p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {loading ? (
          <div className="py-12 text-center space-y-3">
            <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin mx-auto" />
            <h4 className="text-sm font-bold text-stone-900">Evaluating Financial Metrics...</h4>
            <p className="text-xs text-stone-500 max-w-xs mx-auto">
              Analyzing cash flow, tax deductions, and mortgage risk index for {property.title}...
            </p>
          </div>
        ) : analysis ? (
          <div className="space-y-4 text-xs">
            {/* Property Summary Bar */}
            <div className="p-3 bg-stone-50 rounded-2xl border border-stone-100 flex items-center justify-between">
              <div>
                <p className="font-bold text-stone-900">{property.title}</p>
                <p className="text-stone-500 text-[11px]">
                  Price: {property.priceDisplay} • Loan: ${(property.price - downPayment).toLocaleString()}
                </p>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-[11px] font-extrabold ${
                  analysis.affordabilityRating === 'Comfortable'
                    ? 'bg-emerald-100 text-emerald-800'
                    : analysis.affordabilityRating === 'Stretch'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-rose-100 text-rose-800'
                }`}
              >
                {analysis.affordabilityRating} Index
              </span>
            </div>

            {/* Calculated Breakdown Cards */}
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="p-3 bg-stone-900 text-white rounded-2xl">
                <span className="text-[10px] text-stone-400 block font-medium">Est. Monthly Payment</span>
                <span className="text-lg font-black text-emerald-400">
                  ${analysis.monthlyEMI?.toLocaleString() || Math.round(property.estimatedMonthly).toLocaleString()}
                </span>
              </div>

              <div className="p-3 bg-stone-100 rounded-2xl text-stone-900">
                <span className="text-[10px] text-stone-500 block font-medium">Interest Rate & Tenure</span>
                <span className="text-sm font-bold">
                  {interestRate}% • {tenureYears} Years
                </span>
              </div>
            </div>

            {/* AI Summary */}
            {analysis.summary && (
              <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-2xl text-stone-800 font-medium">
                💡 {analysis.summary}
              </div>
            )}

            {/* Key Insights */}
            {analysis.keyInsights && analysis.keyInsights.length > 0 && (
              <div className="space-y-1.5">
                <span className="font-bold text-stone-900 uppercase tracking-wider block text-[10px]">
                  Key Financial Observations
                </span>
                <ul className="space-y-1">
                  {analysis.keyInsights.map((insight, idx) => (
                    <li key={idx} className="flex items-start gap-1.5 text-stone-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{insight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Recommendations */}
            {analysis.recommendations && analysis.recommendations.length > 0 && (
              <div className="p-3 bg-stone-50 rounded-2xl border border-stone-200">
                <span className="font-bold text-stone-900 block text-[10px] uppercase mb-1">
                  AI Advisor Tip
                </span>
                <p className="text-stone-600 text-[11px]">{analysis.recommendations[0]}</p>
              </div>
            )}

            <button
              onClick={onClose}
              className="w-full py-3 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-xl transition-colors shadow-xs"
            >
              Done Reviewing Analysis
            </button>
          </div>
        ) : null}

      </div>
    </div>
  );
};
