'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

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

interface PTOResultsProps {
  pto_days_used: number;
  total_days_off: number;
  efficiency_score: number;
  plans: PlanInfo[];
  onReset: () => void;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString + 'T00:00:00');
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function PTOResults({
  pto_days_used,
  total_days_off,
  efficiency_score,
  plans,
  onReset,
}: PTOResultsProps) {
  return (
    <div className="w-full space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              PTO Days Used
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{pto_days_used}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Days Off
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{total_days_off}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Efficiency Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{efficiency_score}x</div>
            <p className="text-xs text-muted-foreground mt-1">
              Days off per PTO day
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Plans */}
      {plans.map((plan, planIndex) => (
        <Card key={planIndex}>
          <CardHeader>
            <CardTitle>{plan.plan_name}</CardTitle>
            <CardDescription>
              Ranked by efficiency - Plan {planIndex + 1} of {plans.length}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {plan.breaks.map((breakInfo, breakIndex) => (
                <div
                  key={breakIndex}
                  className="border rounded-lg p-4 space-y-2"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold">{breakInfo.description}</h3>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(breakInfo.start_date)} →{' '}
                        {formatDate(breakInfo.end_date)}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-3">
                    <div>
                      <p className="text-xs text-muted-foreground">PTO Days Used</p>
                      <p className="text-lg font-semibold">{breakInfo.pto_days}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Total Days Off
                      </p>
                      <p className="text-lg font-semibold">
                        {breakInfo.total_days_off}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground italic">
                    {breakInfo.reason}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Reset Button */}
      <div className="flex justify-center">
        <Button onClick={onReset} variant="outline">
          Plan Again
        </Button>
      </div>
    </div>
  );
}
