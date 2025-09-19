import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Shield, Globe, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ScanFormProps {
  onScanStart: (url: string) => void;
  isScanning: boolean;
}

export const ScanForm = ({ onScanStart, isScanning }: ScanFormProps) => {
  const [url, setUrl] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!url.trim()) {
      toast({
        title: "URL Required",
        description: "Please enter a valid website URL to scan.",
        variant: "destructive",
      });
      return;
    }

    // Basic URL validation
    try {
      const urlObj = new URL(url.startsWith('http') ? url : `https://${url}`);
      onScanStart(urlObj.toString());
    } catch {
      toast({
        title: "Invalid URL",
        description: "Please enter a valid website URL (e.g., example.com).",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <Shield className="w-12 h-12 text-primary mr-3" />
          <h1 className="text-4xl font-bold text-foreground">GDPR Guard</h1>
        </div>
        <p className="text-xl text-muted-foreground mb-2">
          Automated GDPR Compliance Checker
        </p>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Scan any website for GDPR compliance issues including cookie consent, 
          third-party trackers, privacy policies, and data collection forms.
        </p>
      </div>

      {/* Scan Form */}
      <Card className="p-8 bg-card shadow-lg border-border">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="url" className="text-sm font-medium text-foreground">
              Website URL
            </Label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="url"
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="pl-12 h-12 text-lg"
                placeholder="example.com or https://example.com"
                disabled={isScanning}
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={isScanning}
            className="w-full h-12 text-lg font-semibold bg-primary hover:bg-primary-hover text-primary-foreground"
          >
            {isScanning ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary-foreground border-t-transparent mr-2" />
                Scanning Website...
              </>
            ) : (
              <>
                <Shield className="w-5 h-5 mr-2" />
                Start GDPR Compliance Scan
              </>
            )}
          </Button>
        </form>

        {/* Enhanced Info Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          <div className="p-4 bg-accent rounded-lg">
            <div className="flex items-center mb-2">
              <Shield className="w-5 h-5 text-success mr-2" />
              <h3 className="font-semibold text-accent-foreground">Cookie Classification</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Analyzes cookie types and pre-consent tracking compliance
            </p>
          </div>

          <div className="p-4 bg-accent rounded-lg">
            <div className="flex items-center mb-2">
              <Globe className="w-5 h-5 text-info mr-2" />
              <h3 className="font-semibold text-accent-foreground">Security Scanning</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              HTTPS, SSL/TLS, XSS vulnerabilities, and network security
            </p>
          </div>

          <div className="p-4 bg-accent rounded-lg">
            <div className="flex items-center mb-2">
              <AlertTriangle className="w-5 h-5 text-warning mr-2" />
              <h3 className="font-semibold text-accent-foreground">WCAG Accessibility</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Checks compliance with Web Content Accessibility Guidelines
            </p>
          </div>

          <div className="p-4 bg-accent rounded-lg">
            <div className="flex items-center mb-2">
              <Shield className="w-5 h-5 text-critical mr-2" />
              <h3 className="font-semibold text-accent-foreground">OWASP & Network</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Vulnerability scanning with OWASP ZAP and Nmap
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};