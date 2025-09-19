import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";
import { CheckCircle, Clock, AlertCircle } from "lucide-react";

interface ScanStep {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'running' | 'completed' | 'error';
}

interface ScanProgressProps {
  steps: ScanStep[];
  currentStep: number;
  progress: number;
}

export const ScanProgress = ({ steps, currentStep, progress }: ScanProgressProps) => {
  return (
    <Card className="p-6 bg-card border-border">
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Scanning Progress</h3>
            <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div className="space-y-3">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-start space-x-3">
              <div className="flex-shrink-0 mt-0.5">
                {step.status === 'completed' && (
                  <CheckCircle className="w-5 h-5 text-success" />
                )}
                {step.status === 'running' && (
                  <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                )}
                {step.status === 'pending' && (
                  <Clock className="w-5 h-5 text-muted-foreground" />
                )}
                {step.status === 'error' && (
                  <AlertCircle className="w-5 h-5 text-critical" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium ${
                  step.status === 'completed' 
                    ? 'text-success' 
                    : step.status === 'running'
                    ? 'text-primary'
                    : step.status === 'error'
                    ? 'text-critical'
                    : 'text-muted-foreground'
                }`}>
                  {step.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};