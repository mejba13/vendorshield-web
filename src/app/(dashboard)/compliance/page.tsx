'use client';

import { useState } from 'react';
import {
  Shield,
  AlertCircle,
  CheckCircle,
  Clock,
  FileText,
  Upload,
  Calendar,
  Building2,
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockCertifications, mockVendors } from '@/lib/mock-data';

const certificationTypeLabels: Record<string, string> = {
  soc2_type1: 'SOC 2 Type I',
  soc2_type2: 'SOC 2 Type II',
  iso27001: 'ISO 27001',
  hipaa: 'HIPAA',
  pci_dss: 'PCI DSS',
  gdpr: 'GDPR',
  other: 'Other',
};

const statusColors: Record<string, string> = {
  valid: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  expiring_soon: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  expired: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
};

const frameworks = [
  {
    id: 'soc2',
    name: 'SOC 2',
    description: 'Service Organization Control 2',
    coverage: 78,
    controls: 64,
    compliant: 50,
  },
  {
    id: 'iso27001',
    name: 'ISO 27001',
    description: 'Information Security Management',
    coverage: 65,
    controls: 114,
    compliant: 74,
  },
  {
    id: 'hipaa',
    name: 'HIPAA',
    description: 'Health Insurance Portability',
    coverage: 82,
    controls: 45,
    compliant: 37,
  },
  {
    id: 'pci',
    name: 'PCI DSS',
    description: 'Payment Card Industry Data Security',
    coverage: 91,
    controls: 12,
    compliant: 11,
  },
];

export default function CompliancePage() {
  const [selectedFramework, setSelectedFramework] = useState('soc2');

  const getVendorName = (vendorId: string) => {
    return mockVendors.find((v) => v.id === vendorId)?.name || 'Unknown';
  };

  const validCerts = mockCertifications.filter((c) => c.status === 'valid').length;
  const expiringCerts = mockCertifications.filter((c) => c.status === 'expiring_soon').length;
  const expiredCerts = mockCertifications.filter((c) => c.status === 'expired').length;

  const getDaysUntilExpiry = (date: string) => {
    const diff = new Date(date).getTime() - new Date().getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Compliance</h1>
          <p className="text-muted-foreground">
            Track certifications and compliance frameworks
          </p>
        </div>
        <Button>
          <Upload className="mr-2 h-4 w-4" />
          Upload Certificate
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Valid Certifications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div className="text-2xl font-bold text-green-600">{validCerts}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Expiring Soon
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-yellow-600" />
              <div className="text-2xl font-bold text-yellow-600">{expiringCerts}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Expired
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <div className="text-2xl font-bold text-red-600">{expiredCerts}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Overall Coverage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="text-2xl font-bold">78%</div>
              <Progress value={78} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="certifications" className="space-y-4">
        <TabsList>
          <TabsTrigger value="certifications">Certifications</TabsTrigger>
          <TabsTrigger value="frameworks">Frameworks</TabsTrigger>
        </TabsList>

        {/* Certifications Tab */}
        <TabsContent value="certifications">
          <Card>
            <CardHeader>
              <CardTitle>Vendor Certifications</CardTitle>
              <CardDescription>
                Track and manage vendor compliance certifications
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Vendor</TableHead>
                      <TableHead>Certification</TableHead>
                      <TableHead>Issuer</TableHead>
                      <TableHead>Issue Date</TableHead>
                      <TableHead>Expiration</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockCertifications.map((cert) => {
                      const daysUntilExpiry = getDaysUntilExpiry(cert.expirationDate);
                      return (
                        <TableRow key={cert.id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                                <Building2 className="h-4 w-4 text-muted-foreground" />
                              </div>
                              <span className="font-medium">
                                {getVendorName(cert.vendorId)}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Shield className="h-4 w-4 text-primary" />
                              {certificationTypeLabels[cert.type] || cert.type}
                            </div>
                          </TableCell>
                          <TableCell>{cert.issuer || '-'}</TableCell>
                          <TableCell className="text-muted-foreground">
                            {new Date(cert.issueDate).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              <span
                                className={
                                  daysUntilExpiry < 30
                                    ? 'text-red-600'
                                    : daysUntilExpiry < 90
                                    ? 'text-yellow-600'
                                    : ''
                                }
                              >
                                {new Date(cert.expirationDate).toLocaleDateString()}
                              </span>
                              {daysUntilExpiry > 0 && daysUntilExpiry <= 90 && (
                                <span className="text-xs text-muted-foreground">
                                  ({daysUntilExpiry} days)
                                </span>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={statusColors[cert.status]} variant="secondary">
                              {cert.status === 'expiring_soon'
                                ? 'Expiring Soon'
                                : cert.status.charAt(0).toUpperCase() + cert.status.slice(1)}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Button variant="ghost" size="sm">
                              <FileText className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Frameworks Tab */}
        <TabsContent value="frameworks">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Framework Cards */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Compliance Frameworks</CardTitle>
                <CardDescription>
                  Coverage status across compliance frameworks
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  {frameworks.map((framework) => (
                    <Card
                      key={framework.id}
                      className={`cursor-pointer transition-colors ${
                        selectedFramework === framework.id
                          ? 'border-primary'
                          : 'hover:border-primary/50'
                      }`}
                      onClick={() => setSelectedFramework(framework.id)}
                    >
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg">{framework.name}</CardTitle>
                        <CardDescription className="text-xs">
                          {framework.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Coverage</span>
                            <span className="font-medium">{framework.coverage}%</span>
                          </div>
                          <Progress value={framework.coverage} className="h-2" />
                          <div className="text-xs text-muted-foreground">
                            {framework.compliant} / {framework.controls} controls compliant
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Control Mapping */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>
                  {frameworks.find((f) => f.id === selectedFramework)?.name} Control Mapping
                </CardTitle>
                <CardDescription>
                  Vendor coverage for framework controls
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Control ID</TableHead>
                        <TableHead>Control Name</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Vendors Covered</TableHead>
                        <TableHead>Coverage</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        {
                          id: 'CC1.1',
                          name: 'Control Environment',
                          status: 'compliant',
                          covered: 45,
                          total: 50,
                        },
                        {
                          id: 'CC2.1',
                          name: 'Communication and Information',
                          status: 'compliant',
                          covered: 42,
                          total: 50,
                        },
                        {
                          id: 'CC3.1',
                          name: 'Risk Assessment',
                          status: 'partial',
                          covered: 35,
                          total: 50,
                        },
                        {
                          id: 'CC4.1',
                          name: 'Monitoring Activities',
                          status: 'partial',
                          covered: 30,
                          total: 50,
                        },
                        {
                          id: 'CC5.1',
                          name: 'Logical and Physical Access',
                          status: 'non_compliant',
                          covered: 20,
                          total: 50,
                        },
                      ].map((control) => (
                        <TableRow key={control.id}>
                          <TableCell className="font-mono">{control.id}</TableCell>
                          <TableCell>{control.name}</TableCell>
                          <TableCell>
                            <Badge
                              variant="secondary"
                              className={
                                control.status === 'compliant'
                                  ? 'bg-green-100 text-green-800'
                                  : control.status === 'partial'
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-red-100 text-red-800'
                              }
                            >
                              {control.status === 'non_compliant'
                                ? 'Non-Compliant'
                                : control.status.charAt(0).toUpperCase() +
                                  control.status.slice(1)}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {control.covered} / {control.total}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Progress
                                value={(control.covered / control.total) * 100}
                                className="w-[60px] h-2"
                              />
                              <span className="text-sm text-muted-foreground">
                                {Math.round((control.covered / control.total) * 100)}%
                              </span>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
