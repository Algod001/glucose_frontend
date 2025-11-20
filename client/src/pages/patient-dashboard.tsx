import { useState } from 'react';
import { StatCard } from '@/components/stat-card';
import { BloodSugarChart } from '@/components/blood-sugar-chart';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Activity, TrendingUp, AlertTriangle, Lightbulb, UserCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

export default function PatientDashboard() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock data
  const stats = {
    avgSugar: 125,
    lastReading: 118,
    abnormalities: 3,
  };

  const chartData = [
    { date: '11/14', value: 110 },
    { date: '11/15', value: 135 },
    { date: '11/16', value: 122 },
    { date: '11/17', value: 145 },
    { date: '11/18', value: 118 },
    { date: '11/19', value: 128 },
    { date: '11/20', value: 115 },
  ];

  const recommendations = [
    {
      id: 1,
      source: 'AI',
      advice: 'Your blood sugar levels show a pattern of elevation after breakfast. Consider reducing carbohydrate intake in the morning and incorporating more protein.',
      createdAt: '2024-11-19T10:30:00Z',
    },
    {
      id: 2,
      source: 'Specialist',
      advice: 'Great progress this week! Continue with your current meal plan and exercise routine. Let\'s schedule a follow-up next month.',
      createdAt: '2024-11-18T14:20:00Z',
    },
    {
      id: 3,
      source: 'AI',
      advice: 'Physical activity after meals appears to help maintain stable glucose levels. Try a 10-15 minute walk after dinner.',
      createdAt: '2024-11-17T09:15:00Z',
    },
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: 'Reading Logged',
      description: 'Your blood sugar reading has been saved and sent for AI analysis.',
    });
    
    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Patient Dashboard</h1>
        <p className="text-muted-foreground">Monitor your blood sugar levels and track your health progress</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Average Sugar"
          value={stats.avgSugar}
          subtitle="mg/dL"
          icon={Activity}
          trend={{ value: '↓ 5% from last week', isPositive: true }}
        />
        <StatCard
          title="Last Reading"
          value={stats.lastReading}
          subtitle="mg/dL"
          icon={TrendingUp}
        />
        <StatCard
          title="Abnormalities"
          value={stats.abnormalities}
          subtitle="this week"
          icon={AlertTriangle}
        />
      </div>

      {/* Chart */}
      <BloodSugarChart data={chartData} />

      {/* Two Column Layout: Log Reading & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Log Reading Form */}
        <Card data-testid="card-log-reading">
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Log New Reading</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="value">Blood Sugar (mg/dL)</Label>
                  <Input
                    id="value"
                    name="value"
                    type="number"
                    required
                    placeholder="120"
                    data-testid="input-blood-sugar-value"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Date & Time</Label>
                  <Input
                    id="date"
                    name="date"
                    type="datetime-local"
                    required
                    data-testid="input-date-time"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="food">Food Intake</Label>
                <Input
                  id="food"
                  name="food"
                  placeholder="e.g., Oatmeal with berries"
                  data-testid="input-food-intake"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="activity">Physical Activity</Label>
                <Input
                  id="activity"
                  name="activity"
                  placeholder="e.g., 30 min walk"
                  data-testid="input-activity"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notes (Optional)</Label>
                <Textarea
                  id="notes"
                  name="notes"
                  placeholder="Any additional observations..."
                  rows={3}
                  data-testid="input-notes"
                />
              </div>

              <Button type="submit" className="w-full" disabled={isSubmitting} data-testid="button-submit-reading">
                {isSubmitting ? 'Saving...' : 'Log Reading & Trigger AI Analysis'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Recommendations List */}
        <Card data-testid="card-recommendations">
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="p-4 rounded-lg border border-border space-y-3 hover-elevate"
                  data-testid={`recommendation-${rec.id}`}
                >
                  <div className="flex items-center gap-2">
                    {rec.source === 'AI' ? (
                      <>
                        <Lightbulb className="h-4 w-4 text-primary" />
                        <Badge variant="secondary" className="text-xs" data-testid={`badge-source-ai-${rec.id}`}>AI Generated</Badge>
                      </>
                    ) : (
                      <>
                        <UserCircle className="h-4 w-4 text-primary" />
                        <Badge variant="default" className="text-xs" data-testid={`badge-source-specialist-${rec.id}`}>Specialist</Badge>
                      </>
                    )}
                  </div>
                  <p className="text-base leading-relaxed" data-testid={`text-advice-${rec.id}`}>{rec.advice}</p>
                  <p className="text-sm text-muted-foreground" data-testid={`text-timestamp-${rec.id}`}>
                    {new Date(rec.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
