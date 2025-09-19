import { useState } from "react";
import { ScanForm } from "@/components/ScanForm";
import { ScanProgress } from "@/components/ScanProgress";
import { ComplianceReport, ComplianceResult } from "@/components/ComplianceReport";
import { GDPRScanner } from "@/utils/gdprScanner";
import { useToast } from "@/hooks/use-toast";

type AppState = 'form' | 'scanning' | 'results';

const Index = () => {
  const [state, setState] = useState<AppState>('form');
  const [scanProgress, setScanProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [scanResult, setScanResult] = useState<ComplianceResult | null>(null);
  const { toast } = useToast();

  const scanSteps = [
    {
      id: 'load',
      title: 'Loading website',
      description: 'Navigating to the target website and initializing scan',
      status: 'pending' as 'pending' | 'running' | 'completed' | 'error'
    },
    {
      id: 'cookies',
      title: 'Analyzing cookies',
      description: 'Checking cookie consent implementation and pre-consent tracking',
      status: 'pending' as 'pending' | 'running' | 'completed' | 'error'
    },
    {
      id: 'trackers',
      title: 'Detecting trackers',
      description: 'Identifying third-party tracking services and data sharing',
      status: 'pending' as 'pending' | 'running' | 'completed' | 'error'
    },
    {
      id: 'privacy',
      title: 'Checking privacy policy',
      description: 'Verifying privacy policy accessibility and GDPR compliance',
      status: 'pending' as 'pending' | 'running' | 'completed' | 'error'
    },
    {
      id: 'forms',
      title: 'Scanning forms',
      description: 'Analyzing data collection forms and consent mechanisms',
      status: 'pending' as 'pending' | 'running' | 'completed' | 'error'
    },
    {
      id: 'report',
      title: 'Generating report',
      description: 'Compiling findings into comprehensive compliance report',
      status: 'pending' as 'pending' | 'running' | 'completed' | 'error'
    }
  ];

  const [steps, setSteps] = useState(scanSteps);

  const updateStepStatus = (stepIndex: number, status: 'pending' | 'running' | 'completed' | 'error') => {
    setSteps(prev => prev.map((step, index) => 
      index === stepIndex ? { ...step, status } : step
    ));
  };

  const handleScanStart = async (url: string) => {
    setState('scanning');
    setScanProgress(0);
    setCurrentStep(0);
    setSteps(scanSteps);

    try {
      const result = await GDPRScanner.scanWebsite(url, (stepName, progress) => {
        setScanProgress(progress);
        
        // Update current step based on progress
        const stepIndex = Math.floor((progress / 100) * steps.length);
        const clampedStepIndex = Math.min(stepIndex, steps.length - 1);
        
        if (clampedStepIndex !== currentStep) {
          // Complete previous step
          if (currentStep < steps.length) {
            updateStepStatus(currentStep, 'completed');
          }
          setCurrentStep(clampedStepIndex);
        }
        
        // Update current running step
        if (clampedStepIndex < steps.length && progress < 100) {
          updateStepStatus(clampedStepIndex, 'running');
        }
      });

      // Mark all steps as completed
      setSteps(prev => prev.map(step => ({ ...step, status: 'completed' as const })));
      
      setScanResult(result);
      setState('results');
      
      toast({
        title: "Scan Complete",
        description: `GDPR compliance scan finished for ${url}`,
      });
    } catch (error) {
      console.error('Scan failed:', error);
      
      // Mark current step as error
      updateStepStatus(currentStep, 'error');
      
      toast({
        title: "Scan Failed",
        description: "An error occurred during the compliance scan. Please try again.",
        variant: "destructive",
      });
      
      setState('form');
    }
  };

  const handleNewScan = () => {
    setState('form');
    setScanProgress(0);
    setCurrentStep(0);
    setScanResult(null);
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="container mx-auto">
        {state === 'form' && (
          <ScanForm 
            onScanStart={handleScanStart} 
            isScanning={false}
          />
        )}
        
        {state === 'scanning' && (
          <div className="w-full max-w-2xl mx-auto">
            <ScanProgress 
              steps={steps}
              currentStep={currentStep}
              progress={scanProgress}
            />
          </div>
        )}
        
        {state === 'results' && scanResult && (
          <ComplianceReport 
            result={scanResult}
            onNewScan={handleNewScan}
          />
        )}
      </div>
    </div>
  );
};

export default Index;
