'use client';

import { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Shield,
  Globe,
  Lock,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  RefreshCw,
  Search,
  Filter,
  Bell,
  ExternalLink,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockMonitoringEvents, mockVendors } from '@/lib/mock-data';
import type { CriticalityLevel, MonitoringEventType } from '@/types';

const severityColors: Record<CriticalityLevel, string> = {
  critical: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  high: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
};

const eventTypeIcons: Record<MonitoringEventType, React.ElementType> = {
  ssl_expiry: Lock,
  dns_change: Globe,
  breach_detected: AlertTriangle,
  vulnerability_found: Shield,
  certificate_issue: Lock,
  security_rating_change: Activity,
  news_alert: Bell,
};

const statusConfig = {
  new: { color: 'bg-red-100 text-red-800', label: 'New' },
  acknowledged: { color: 'bg-blue-100 text-blue-800', label: 'Acknowledged' },
  investigating: { color: 'bg-yellow-100 text-yellow-800', label: 'Investigating' },
  resolved: { color: 'bg-green-100 text-green-800', label: 'Resolved' },
  false_positive: { color: 'bg-gray-100 text-gray-800', label: 'False Positive' },
};

// Mock security metrics for vendors
const vendorSecurityMetrics = [
  {
    vendorId: 'v1',
    sslStatus: 'valid',
    sslExpiry: '2025-06-15',
    dnsSecure: true,
    emailSecurity: { spf: true, dkim: true, dmarc: true },
    securityScore: 92,
    lastScan: '2024-12-20T10:30:00Z',
  },
  {
    vendorId: 'v2',
    sslStatus: 'valid',
    sslExpiry: '2025-03-10',
    dnsSecure: true,
    emailSecurity: { spf: true, dkim: true, dmarc: false },
    securityScore: 78,
    lastScan: '2024-12-20T09:15:00Z',
  },
  {
    vendorId: 'v3',
    sslStatus: 'valid',
    sslExpiry: '2025-08-22',
    dnsSecure: true,
    emailSecurity: { spf: true, dkim: true, dmarc: true },
    securityScore: 95,
    lastScan: '2024-12-20T11:00:00Z',
  },
  {
    vendorId: 'v4',
    sslStatus: 'expiring',
    sslExpiry: '2025-01-02',
    dnsSecure: false,
    emailSecurity: { spf: true, dkim: false, dmarc: false },
    securityScore: 62,
    lastScan: '2024-12-19T14:45:00Z',
  },
];

export default function MonitoringPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredEvents = mockMonitoringEvents.filter((event) => {
    const vendor = mockVendors.find((v) => v.id === event.vendorId);
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      false;
    const matchesSeverity = severityFilter === 'all' || event.severity === severityFilter;
    const matchesStatus = statusFilter === 'all' || event.status === statusFilter;
    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const getVendorName = (vendorId: string) => {
    return mockVendors.find((v) => v.id === vendorId)?.name || 'Unknown';
  };

  const newAlerts = mockMonitoringEvents.filter((e) => e.status === 'new').length;
  const criticalAlerts = mockMonitoringEvents.filter((e) => e.severity === 'critical').length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Monitoring</h1>
          <p className="text-muted-foreground">
            Continuous security monitoring and threat intelligence
          </p>
        </div>
        <Button>
          <RefreshCw className="mr-2 h-4 w-4" />
          Run Scan
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              New Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-red-600" />
              <div className="text-2xl font-bold text-red-600">{newAlerts}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Critical Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <div className="text-2xl font-bold text-red-600">{criticalAlerts}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Vendors Monitored
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Eye className="h-5 w-5 text-primary" />
              <div className="text-2xl font-bold">{mockVendors.length}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Last Scan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-muted-foreground" />
              <div className="text-lg font-medium">2 hours ago</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="alerts" className="space-y-4">
        <TabsList>
          <TabsTrigger value="alerts">Security Alerts</TabsTrigger>
          <TabsTrigger value="security">Security Status</TabsTrigger>
        </TabsList>

        {/* Alerts Tab */}
        <TabsContent value="alerts">
          <Card>
            <CardHeader>
              <CardTitle>Security Alerts</CardTitle>
              <CardDescription>
                Real-time monitoring events and threat intelligence
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search alerts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2">
                  <Select value={severityFilter} onValueChange={setSeverityFilter}>
                    <SelectTrigger className="w-[150px]">
                      <Filter className="mr-2 h-4 w-4" />
                      <SelectValue placeholder="Severity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Severity</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[150px]">
                      <Filter className="mr-2 h-4 w-4" />
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="new">New</SelectItem>
                      <SelectItem value="acknowledged">Acknowledged</SelectItem>
                      <SelectItem value="investigating">Investigating</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Alert</TableHead>
                      <TableHead>Vendor</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Detected</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredEvents.map((event) => {
                      const EventIcon = eventTypeIcons[event.type] || Activity;
                      return (
                        <TableRow key={event.id}>
                          <TableCell>
                            <div className="flex items-start gap-3">
                              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                                <EventIcon className="h-5 w-5 text-muted-foreground" />
                              </div>
                              <div className="max-w-[300px]">
                                <div className="font-medium">{event.title}</div>
                                <div className="text-sm text-muted-foreground truncate">
                                  {event.description}
                                </div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              {getVendorName(event.vendorId)}
                              <ExternalLink className="h-3 w-3 text-muted-foreground" />
                            </div>
                          </TableCell>
                          <TableCell className="capitalize">
                            {event.type.replace('_', ' ')}
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={severityColors[event.severity]}
                              variant="secondary"
                            >
                              {event.severity}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={statusConfig[event.status].color}
                              variant="secondary"
                            >
                              {statusConfig[event.status].label}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {new Date(event.detectedAt).toLocaleString()}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              {event.status === 'new' && (
                                <Button variant="outline" size="sm">
                                  Acknowledge
                                </Button>
                              )}
                              {event.status === 'investigating' && (
                                <Button variant="outline" size="sm">
                                  Resolve
                                </Button>
                              )}
                            </div>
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

        {/* Security Status Tab */}
        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Vendor Security Status</CardTitle>
              <CardDescription>
                Overview of security posture for monitored vendors
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Vendor</TableHead>
                      <TableHead>Security Score</TableHead>
                      <TableHead>SSL Status</TableHead>
                      <TableHead>DNS Secure</TableHead>
                      <TableHead>Email Security</TableHead>
                      <TableHead>Last Scan</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {vendorSecurityMetrics.map((metric) => (
                      <TableRow key={metric.vendorId}>
                        <TableCell>
                          <span className="font-medium">
                            {getVendorName(metric.vendorId)}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div
                              className={`text-lg font-bold ${
                                metric.securityScore >= 80
                                  ? 'text-green-600'
                                  : metric.securityScore >= 60
                                  ? 'text-yellow-600'
                                  : 'text-red-600'
                              }`}
                            >
                              {metric.securityScore}
                            </div>
                            <span className="text-sm text-muted-foreground">/ 100</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {metric.sslStatus === 'valid' ? (
                              <CheckCircle className="h-4 w-4 text-green-600" />
                            ) : (
                              <AlertTriangle className="h-4 w-4 text-yellow-600" />
                            )}
                            <span className="text-sm capitalize">{metric.sslStatus}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {metric.dnsSecure ? (
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          ) : (
                            <XCircle className="h-4 w-4 text-red-600" />
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Badge
                              variant="outline"
                              className={
                                metric.emailSecurity.spf
                                  ? 'border-green-500 text-green-600'
                                  : 'border-red-500 text-red-600'
                              }
                            >
                              SPF
                            </Badge>
                            <Badge
                              variant="outline"
                              className={
                                metric.emailSecurity.dkim
                                  ? 'border-green-500 text-green-600'
                                  : 'border-red-500 text-red-600'
                              }
                            >
                              DKIM
                            </Badge>
                            <Badge
                              variant="outline"
                              className={
                                metric.emailSecurity.dmarc
                                  ? 'border-green-500 text-green-600'
                                  : 'border-red-500 text-red-600'
                              }
                            >
                              DMARC
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {new Date(metric.lastScan).toLocaleString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
