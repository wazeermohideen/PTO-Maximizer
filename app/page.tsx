'use client';

import { useState } from 'react';
import { PTOForm } from '@/components/pto-form';
import { PTOResults } from '@/components/pto-results';

interface BreakInfo {
  description: string;
  start_date: string;
  end_date: string;
  pto_days: number;
  total_days_off: number;
  reason: string;
}

interface PlanInfo {
  plan_name: string;
  breaks: BreakInfo[];
}

interface PTOPlanResponse {
  pto_days_used: number;
  total_days_off: number;
  efficiency_score: number;
  plans: PlanInfo[];
}

export default function Home() {
  const [results, setResults] = useState<PTOPlanResponse | null>(null);

  function handleReset() {
    setResults(null);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            PTO Maximizer
          </h1>
          <p className="text-lg text-muted-foreground">
            Strategically plan your paid time off to maximize consecutive days off in 2026
          </p>
        </div>

        {/* Content */}
        {!results ? (
          <div className="flex justify-center">
            <PTOForm onResults={setResults} />
          </div>
        ) : (
          <PTOResults {...results} onReset={handleReset} />
        )}
      </div>
    </main>
  );
}
