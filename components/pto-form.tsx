'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface PTOPlanResponse {
  pto_days_used: number;
  total_days_off: number;
  efficiency_score: number;
  plans: Array<{
    plan_name: string;
    breaks: Array<{
      description: string;
      start_date: string;
      end_date: string;
      pto_days: number;
      total_days_off: number;
      reason: string;
    }>;
  }>;
}

interface PTOFormProps {
  onResults: (data: PTOPlanResponse) => void;
}

export function PTOForm({ onResults }: PTOFormProps) {
  const [ptoDays, setPtoDays] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const days = parseInt(ptoDays, 10);
    if (!ptoDays || days < 1) {
      setError('Please enter a valid number of PTO days');
      return;
    }

    if (days > 365) {
      setError('PTO days cannot exceed 365');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/generate-plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ptoDays: days,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate PTO plan');
      }

      const data = (await response.json()) as PTOPlanResponse;
      onResults(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'An error occurred. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>PTO Maximizer</CardTitle>
        <CardDescription>
          Plan your 2026 PTO strategically to maximize consecutive days off
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="pto-days">How many PTO days do you have?</Label>
            <Input
              id="pto-days"
              type="number"
              min="1"
              max="365"
              placeholder="Enter number of days"
              value={ptoDays}
              onChange={(e) => setPtoDays(e.target.value)}
              disabled={isLoading}
            />
            <p className="text-xs text-muted-foreground">
              For 2026 calendar year (Mon-Fri only)
            </p>
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={isLoading || !ptoDays}
          >
            {isLoading ? 'Generating plans...' : 'Generate Plans'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
