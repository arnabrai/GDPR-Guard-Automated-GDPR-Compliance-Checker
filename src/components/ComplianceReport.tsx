import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Info,
  Download,
  Eye,
  Globe,
  Cookie,
  FileText,
  Server,
  Lock,
  Monitor,
  MapPin
} from "lucide-react";

export interface ComplianceIssue {
  id: string;
  category: 'cookies' | 'trackers' | 'privacy-policy' | 'forms' | 'security' | 'accessibility' | 'vulnerabilities' | 'network';
  severity: 'critical' | 'warning' | 'info' | 'success';
  title: string;
  description: string;
  recommendation?: string;
  details?: string[];
}

export interface WebsiteInfo {
  domain: string;
  title: string;
  description: string;
  technologies: string[];
  serverLocation: string;
  httpsEnabled: boolean;
  cookieCount: number;
  thirdPartyDomains: number;
}

export interface ComplianceResult {
  url: string;
  scanDate: string;
  overallScore: number;
  issues: ComplianceIssue[];
  summary: {
    critical: number;
    warning: number;
    info: number;
    success: number;
  };
  websiteInfo: WebsiteInfo;
}

interface ComplianceReportProps {
  result: ComplianceResult;
  onNewScan: () => void;
}

const severityConfig = {
  critical: {
    icon: XCircle,
    color: 'text-critical',
    bgColor: 'bg-critical',
    label: 'Critical',
    description: 'High-risk GDPR compliance issues that require immediate attention'
  },
  warning: {
    icon: AlertTriangle,
    color: 'text-warning',
    bgColor: 'bg-warning',
    label: 'Warning',
    description: 'Potential compliance issues that should be reviewed'
  },
  info: {
    icon: Info,
    color: 'text-info',
    bgColor: 'bg-info',
    label: 'Info',
    description: 'Informational findings for your review'
  },
  success: {
    icon: CheckCircle,
    color: 'text-success',
    bgColor: 'bg-success',
    label: 'Compliant',
    description: 'GDPR compliance requirements appear to be met'
  }
};

const categoryConfig = {
  cookies: {
    icon: Cookie,
    label: 'Cookie Compliance & Classification',
    color: 'text-blue-600'
  },
  trackers: {
    icon: Globe,
    label: 'Third-Party Scripts & Trackers',
    color: 'text-purple-600'
  },
  'privacy-policy': {
    icon: FileText,
    label: 'Privacy Policy & Documentation',
    color: 'text-green-600'
  },
  forms: {
    icon: Eye,
    label: 'Data Collection Forms',
    color: 'text-orange-600'
  },
  security: {
    icon: Lock,
    label: 'Transmission Security & SSL',
    color: 'text-red-600'
  },
  accessibility: {
    icon: Monitor,
    label: 'Accessibility Compliance (WCAG)',
    color: 'text-indigo-600'
  },
  vulnerabilities: {
    icon: Shield,
    label: 'Security Vulnerabilities',
    color: 'text-pink-600'
  },
  network: {
    icon: Server,
    label: 'Network Security Scan',
    color: 'text-cyan-600'
  }
};

export const ComplianceReport = ({ result, onNewScan }: ComplianceReportProps) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-critical';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Good Compliance';
    if (score >= 60) return 'Needs Improvement';
    return 'High Risk';
  };

  const exportReport = () => {
    const reportData = {
      website: result.websiteInfo,
      scan: {
        url: result.url,
        date: result.scanDate,
        score: result.overallScore
      },
      summary: result.summary,
      issues: result.issues
    };

    const dataStr = JSON.stringify(reportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `gdpr-compliance-report-${result.websiteInfo.domain}-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const exportPDF = () => {
    // Create HTML content for PDF
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>GDPR Compliance Report - ${result.websiteInfo.domain}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          .header { text-align: center; margin-bottom: 30px; }
          .score { font-size: 48px; font-weight: bold; color: ${result.overallScore >= 80 ? '#22c55e' : result.overallScore >= 60 ? '#f59e0b' : '#ef4444'}; }
          .section { margin: 20px 0; }
          .issue { margin: 10px 0; padding: 10px; border-left: 4px solid #ccc; }
          .critical { border-left-color: #ef4444; }
          .warning { border-left-color: #f59e0b; }
          .success { border-left-color: #22c55e; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>GDPR Compliance Report</h1>
          <h2>${result.websiteInfo.domain}</h2>
          <div class="score">${result.overallScore}/100</div>
          <p>Generated on ${new Date(result.scanDate).toLocaleDateString()}</p>
        </div>
        
        <div class="section">
          <h3>Website Information</h3>
          <p><strong>Domain:</strong> ${result.websiteInfo.domain}</p>
          <p><strong>Technologies:</strong> ${result.websiteInfo.technologies.join(', ')}</p>
          <p><strong>Server Location:</strong> ${result.websiteInfo.serverLocation}</p>
          <p><strong>HTTPS Enabled:</strong> ${result.websiteInfo.httpsEnabled ? 'Yes' : 'No'}</p>
        </div>

        <div class="section">
          <h3>Summary</h3>
          <p>Critical Issues: ${result.summary.critical}</p>
          <p>Warnings: ${result.summary.warning}</p>
          <p>Compliant Items: ${result.summary.success}</p>
        </div>

        <div class="section">
          <h3>Issues Found</h3>
          ${result.issues.map(issue => `
            <div class="issue ${issue.severity}">
              <h4>${issue.title}</h4>
              <p>${issue.description}</p>
              ${issue.recommendation ? `<p><strong>Recommendation:</strong> ${issue.recommendation}</p>` : ''}
            </div>
          `).join('')}
        </div>
      </body>
      </html>
    `;

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(htmlContent);
      printWindow.document.close();
      printWindow.focus();
      setTimeout(() => {
        printWindow.print();
        printWindow.close();
      }, 250);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <Card className="p-6 bg-card border-border">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              GDPR Compliance Report
            </h2>
            <p className="text-muted-foreground">
              Scanned: <span className="font-medium">{result.url}</span>
            </p>
            <p className="text-sm text-muted-foreground">
              {new Date(result.scanDate).toLocaleString()}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex gap-2">
              <Button variant="outline" onClick={exportReport} className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export JSON
              </Button>
              <Button variant="outline" onClick={exportPDF} className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Export PDF
              </Button>
            </div>
            <Button onClick={onNewScan} className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              New Scan
            </Button>
          </div>
        </div>
      </Card>

      {/* Website Information */}
      <Card className="p-6 bg-card border-border">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Monitor className="w-5 h-5" />
          Website Information
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">Domain</p>
            <p className="text-foreground font-medium">{result.websiteInfo.domain}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">Server Location</p>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <p className="text-foreground">{result.websiteInfo.serverLocation}</p>
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">Security</p>
            <div className="flex items-center gap-1">
              <Lock className="w-4 h-4 text-success" />
              <p className="text-foreground">HTTPS Enabled</p>
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">Cookies Found</p>
            <p className="text-foreground font-medium">{result.websiteInfo.cookieCount}</p>
          </div>
        </div>
        
        <div className="mt-4">
          <p className="text-sm font-medium text-muted-foreground mb-2">Technologies Detected</p>
          <div className="flex flex-wrap gap-2">
            {result.websiteInfo.technologies.map((tech, index) => (
              <span key={index} className="px-2 py-1 bg-accent text-accent-foreground text-xs rounded-md">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Card>

      {/* Overall Score */}
      <Card className="p-6 bg-card border-border">
        <div className="text-center">
          <div className={`text-6xl font-bold mb-2 ${getScoreColor(result.overallScore)}`}>
            {result.overallScore}
          </div>
          <div className="text-lg font-semibold text-foreground mb-1">
            {getScoreLabel(result.overallScore)}
          </div>
          <p className="text-muted-foreground">
            Overall GDPR Compliance Score
          </p>
          <div className="mt-4 text-sm text-muted-foreground">
            <p>Score is consistent for this domain and calculated based on:</p>
            <p>Critical issues (-25 pts each) • Warnings (-10 pts each) • Compliant items (+5 pts each)</p>
          </div>
        </div>
      </Card>

      {/* Summary Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(result.summary).map(([severity, count]) => {
          const config = severityConfig[severity as keyof typeof severityConfig];
          const Icon = config.icon;
          
          return (
            <Card key={severity} className="p-4 bg-card border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-foreground">{count}</p>
                  <p className="text-sm font-medium text-foreground">{config.label}</p>
                </div>
                <Icon className={`w-8 h-8 ${config.color}`} />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Issues by Category */}
      <div className="space-y-6">
        {Object.entries(categoryConfig).map(([category, config]) => {
          const categoryIssues = result.issues.filter(issue => issue.category === category);
          if (categoryIssues.length === 0) return null;

          const Icon = config.icon;

          return (
            <Card key={category} className="p-6 bg-card border-border">
              <div className="flex items-center gap-3 mb-4">
                <Icon className={`w-6 h-6 ${config.color}`} />
                <h3 className="text-xl font-semibold text-foreground">
                  {config.label}
                </h3>
                <Badge variant="secondary">{categoryIssues.length}</Badge>
              </div>

              <div className="space-y-4">
                {categoryIssues
                  .sort((a, b) => {
                    const severityOrder = { critical: 0, warning: 1, info: 2, success: 3 };
                    return severityOrder[a.severity] - severityOrder[b.severity];
                  })
                  .map((issue, index) => {
                    const severityConfig_ = severityConfig[issue.severity];
                    const SeverityIcon = severityConfig_.icon;

                    return (
                      <div key={issue.id} className="space-y-3">
                        <div className="flex items-start gap-3 p-4 rounded-lg border border-border bg-card/50">
                          <SeverityIcon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${severityConfig_.color}`} />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-semibold text-foreground">{issue.title}</h4>
                              <Badge 
                                variant="secondary" 
                                className={`${severityConfig_.bgColor} text-white text-xs px-2 py-0.5`}
                              >
                                {severityConfig_.label}
                              </Badge>
                            </div>
                            <p className="text-muted-foreground mb-3 leading-relaxed">{issue.description}</p>
                            
                            {issue.recommendation && (
                              <div className="p-3 bg-accent/10 border border-accent/20 rounded-lg mb-3">
                                <div className="flex items-center gap-1 mb-1">
                                  <CheckCircle className="w-4 h-4 text-success" />
                                  <p className="text-sm font-medium text-accent-foreground">
                                    Recommended Action:
                                  </p>
                                </div>
                                <p className="text-sm text-muted-foreground leading-relaxed">{issue.recommendation}</p>
                              </div>
                            )}

                            {issue.details && issue.details.length > 0 && (
                              <div className="mt-3">
                                <p className="text-sm font-medium text-foreground mb-2 flex items-center gap-1">
                                  <Info className="w-4 h-4" />
                                  Technical Details:
                                </p>
                                <ul className="text-sm text-muted-foreground space-y-2 bg-muted/20 rounded-md p-3">
                                  {issue.details.map((detail, detailIndex) => (
                                    <li key={detailIndex} className="flex items-start gap-2">
                                      <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full mt-1.5 flex-shrink-0" />
                                      <span className="leading-relaxed">{detail}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                        {index < categoryIssues.length - 1 && <Separator className="my-2" />}
                      </div>
                    );
                  })}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};