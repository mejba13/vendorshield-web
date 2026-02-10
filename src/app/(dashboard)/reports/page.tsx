'use client';

import { useState } from 'react';
import {
  FileText,
  Download,
  Calendar,
  BarChart3,
  PieChart,
  TrendingUp,
  Clock,
  Plus,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

const reportTemplates = [
  {
    id: 'exec-summary',
    name: 'Executive Summary',
    description: 'High-level overview for leadership and board reporting',
    icon: TrendingUp,
    sections: ['Risk Overview', 'Key Metrics', 'Trend Analysis', 'Recommendations'],
  },
  {
    id: 'vendor-risk',
    name: 'Vendor Risk Report',
    description: 'Detailed risk analysis for all or specific vendors',
    icon: BarChart3,
    sections: ['Vendor List', 'Risk Scores', 'Assessment Status', 'Risk Details'],
  },
  {
    id: 'compliance',
    name: 'Compliance Report',
    description: 'Certification tracking and framework compliance status',
    icon: FileText,
    sections: ['Certification Status', 'Framework Coverage', 'Gaps', 'Action Items'],
  },
  {
    id: 'assessment',
    name: 'Assessment Report',
    description: 'Questionnaire results and assessment findings',
    icon: PieChart,
    sections: ['Assessment Summary', 'Response Analysis', 'Findings', 'Recommendations'],
  },
];

const recentReports = [
  {
    id: 'r1',
    name: 'Q4 2024 Executive Summary',
    type: 'Executive Summary',
    generatedAt: '2024-12-15T10:30:00Z',
    generatedBy: 'Sarah Chen',
    format: 'PDF',
    size: '2.4 MB',
  },
  {
    id: 'r2',
    name: 'Critical Vendors Risk Report',
    type: 'Vendor Risk Report',
    generatedAt: '2024-12-10T14:22:00Z',
    generatedBy: 'Marcus Rodriguez',
    format: 'PDF',
    size: '5.1 MB',
  },
  {
    id: 'r3',
    name: 'SOC 2 Compliance Status',
    type: 'Compliance Report',
    generatedAt: '2024-12-08T09:15:00Z',
    generatedBy: 'Jennifer Park',
    format: 'PDF',
    size: '1.8 MB',
  },
  {
    id: 'r4',
    name: 'Salesforce Assessment Report',
    type: 'Assessment Report',
    generatedAt: '2024-12-05T16:45:00Z',
    generatedBy: 'Marcus Rodriguez',
    format: 'PDF',
    size: '3.2 MB',
  },
];

const scheduledReports = [
  {
    id: 's1',
    name: 'Weekly Risk Summary',
    frequency: 'Weekly',
    nextRun: '2024-12-23T08:00:00Z',
    recipients: ['security-team@company.com'],
  },
  {
    id: 's2',
    name: 'Monthly Executive Report',
    frequency: 'Monthly',
    nextRun: '2025-01-01T08:00:00Z',
    recipients: ['executives@company.com', 'board@company.com'],
  },
];

export default function ReportsPage() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState('');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
          <p className="text-muted-foreground">
            Generate and schedule compliance and risk reports
          </p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Generate Report
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[525px]">
            <DialogHeader>
              <DialogTitle>Generate Report</DialogTitle>
              <DialogDescription>
                Select a report template and configure options.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="template">Report Template</Label>
                <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select template" />
                  </SelectTrigger>
                  <SelectContent>
                    {reportTemplates.map((template) => (
                      <SelectItem key={template.id} value={template.id}>
                        {template.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Date Range</Label>
                <Select defaultValue="last-30">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="last-7">Last 7 days</SelectItem>
                    <SelectItem value="last-30">Last 30 days</SelectItem>
                    <SelectItem value="last-90">Last 90 days</SelectItem>
                    <SelectItem value="custom">Custom range</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Format</Label>
                <Select defaultValue="pdf">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF</SelectItem>
                    <SelectItem value="xlsx">Excel (XLSX)</SelectItem>
                    <SelectItem value="csv">CSV</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Include Sections</Label>
                <div className="grid grid-cols-2 gap-2">
                  {['Risk Summary', 'Vendor Details', 'Charts', 'Recommendations'].map(
                    (section) => (
                      <div key={section} className="flex items-center space-x-2">
                        <Checkbox id={section} defaultChecked />
                        <Label htmlFor={section} className="text-sm font-normal">
                          {section}
                        </Label>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsCreateDialogOpen(false)}>
                Generate Report
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Report Templates */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {reportTemplates.map((template) => {
          const Icon = template.icon;
          return (
            <Card
              key={template.id}
              className="cursor-pointer hover:border-primary/50 transition-colors"
              onClick={() => {
                setSelectedTemplate(template.id);
                setIsCreateDialogOpen(true);
              }}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-base">{template.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  {template.description}
                </p>
                <div className="flex flex-wrap gap-1">
                  {template.sections.slice(0, 3).map((section) => (
                    <Badge key={section} variant="secondary" className="text-xs">
                      {section}
                    </Badge>
                  ))}
                  {template.sections.length > 3 && (
                    <Badge variant="secondary" className="text-xs">
                      +{template.sections.length - 3}
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Reports */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Reports</CardTitle>
            <CardDescription>Previously generated reports</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentReports.map((report) => (
                <div
                  key={report.id}
                  className="flex items-center justify-between p-3 rounded-lg border"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <div className="font-medium">{report.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {report.type} • {report.size} •{' '}
                        {new Date(report.generatedAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Scheduled Reports */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Scheduled Reports</CardTitle>
                <CardDescription>Automated report generation</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Schedule
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {scheduledReports.map((schedule) => (
                <div
                  key={schedule.id}
                  className="flex items-center justify-between p-3 rounded-lg border"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      <Calendar className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <div className="font-medium">{schedule.name}</div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Badge variant="outline">{schedule.frequency}</Badge>
                        <span>•</span>
                        <Clock className="h-3 w-3" />
                        <span>
                          Next: {new Date(schedule.nextRun).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    Edit
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
