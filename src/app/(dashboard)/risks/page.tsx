'use client';

import { useState } from 'react';
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  AlertTriangle,
  CheckCircle,
  Clock,
  ArrowRight,
  TrendingDown,
  TrendingUp,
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockRisks, mockVendors } from '@/lib/mock-data';
import type { CriticalityLevel, RiskStatus } from '@/types';

const severityColors: Record<CriticalityLevel, string> = {
  critical: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  high: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
};

const statusConfig: Record<RiskStatus, { color: string; icon: React.ElementType }> = {
  open: { color: 'bg-red-100 text-red-800', icon: AlertTriangle },
  in_progress: { color: 'bg-blue-100 text-blue-800', icon: Clock },
  mitigated: { color: 'bg-green-100 text-green-800', icon: CheckCircle },
  accepted: { color: 'bg-purple-100 text-purple-800', icon: CheckCircle },
  closed: { color: 'bg-gray-100 text-gray-800', icon: CheckCircle },
};

// Risk Matrix component
function RiskMatrix() {
  const impactLevels = ['Catastrophic', 'Major', 'Moderate', 'Minor', 'Insignificant'];
  const likelihoodLevels = ['Very Likely', 'Likely', 'Possible', 'Unlikely', 'Rare'];

  const getMatrixColor = (impact: number, likelihood: number): string => {
    const score = (5 - impact) * (5 - likelihood);
    if (score >= 16) return 'bg-red-500';
    if (score >= 9) return 'bg-orange-500';
    if (score >= 4) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getRiskCount = (impact: string, likelihood: string): number => {
    return mockRisks.filter(
      (r) =>
        r.impact.toLowerCase().replace('_', ' ') === impact.toLowerCase() &&
        r.likelihood.toLowerCase().replace('_', ' ') === likelihood.toLowerCase()
    ).length;
  };

  return (
    <div className="overflow-auto">
      <div className="min-w-[500px]">
        <div className="flex">
          <div className="w-24 flex items-center justify-center">
            <span className="text-xs font-medium text-muted-foreground -rotate-90 whitespace-nowrap">
              LIKELIHOOD
            </span>
          </div>
          <div className="flex-1">
            <div className="text-center text-xs font-medium text-muted-foreground mb-2">
              IMPACT
            </div>
            <div className="grid grid-cols-5 gap-1 mb-1">
              {impactLevels.map((impact) => (
                <div key={impact} className="text-center text-xs text-muted-foreground">
                  {impact}
                </div>
              ))}
            </div>
            {likelihoodLevels.map((likelihood, lIdx) => (
              <div key={likelihood} className="grid grid-cols-5 gap-1 mb-1">
                {impactLevels.map((impact, iIdx) => {
                  const count = getRiskCount(impact, likelihood);
                  return (
                    <div
                      key={`${likelihood}-${impact}`}
                      className={`h-12 rounded flex items-center justify-center text-white text-sm font-medium ${getMatrixColor(
                        iIdx,
                        lIdx
                      )} ${count > 0 ? 'opacity-100' : 'opacity-50'}`}
                    >
                      {count > 0 ? count : ''}
                    </div>
                  );
                })}
              </div>
            ))}
            <div className="flex justify-end mt-2">
              {likelihoodLevels.map((level) => (
                <div key={level} className="w-1/5 text-center text-xs text-muted-foreground">
                  {level}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RisksPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredRisks = mockRisks.filter((risk) => {
    const vendor = mockVendors.find((v) => v.id === risk.vendorId);
    const matchesSearch =
      risk.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      false;
    const matchesSeverity = severityFilter === 'all' || risk.severity === severityFilter;
    const matchesStatus = statusFilter === 'all' || risk.status === statusFilter;
    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const getVendorName = (vendorId: string) => {
    return mockVendors.find((v) => v.id === vendorId)?.name || 'Unknown';
  };

  const openRisks = mockRisks.filter((r) => r.status === 'open').length;
  const criticalRisks = mockRisks.filter((r) => r.severity === 'critical').length;
  const mitigatedThisMonth = mockRisks.filter((r) => r.status === 'mitigated').length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Risks</h1>
          <p className="text-muted-foreground">
            Identify, assess, and mitigate vendor risks
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Log Risk
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Open Risks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold text-red-600">{openRisks}</div>
              <Badge variant="secondary" className="text-red-600">
                <TrendingUp className="mr-1 h-3 w-3" />
                +2
              </Badge>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Critical Risks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{criticalRisks}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Mitigated This Month
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold text-green-600">{mitigatedThisMonth}</div>
              <Badge variant="secondary" className="text-green-600">
                <TrendingDown className="mr-1 h-3 w-3" />
                Good
              </Badge>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg Resolution Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12 days</div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for Matrix and List views */}
      <Tabs defaultValue="list" className="space-y-4">
        <TabsList>
          <TabsTrigger value="list">Risk List</TabsTrigger>
          <TabsTrigger value="matrix">Risk Matrix</TabsTrigger>
        </TabsList>

        <TabsContent value="matrix">
          <Card>
            <CardHeader>
              <CardTitle>Risk Heat Map</CardTitle>
              <CardDescription>
                Visual representation of risks by likelihood and impact
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RiskMatrix />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="list">
          <Card>
            <CardHeader>
              <CardTitle>All Risks</CardTitle>
              <CardDescription>
                Comprehensive list of identified vendor risks
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search risks..."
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
                      <SelectItem value="open">Open</SelectItem>
                      <SelectItem value="in_progress">In Progress</SelectItem>
                      <SelectItem value="mitigated">Mitigated</SelectItem>
                      <SelectItem value="accepted">Accepted</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Risk</TableHead>
                      <TableHead>Vendor</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Owner</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredRisks.map((risk) => {
                      const StatusIcon = statusConfig[risk.status].icon;
                      return (
                        <TableRow key={risk.id}>
                          <TableCell>
                            <div className="max-w-[300px]">
                              <div className="font-medium truncate">{risk.title}</div>
                              <div className="text-sm text-muted-foreground truncate">
                                {risk.description}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>{getVendorName(risk.vendorId)}</TableCell>
                          <TableCell className="capitalize">{risk.category}</TableCell>
                          <TableCell>
                            <Badge
                              className={severityColors[risk.severity]}
                              variant="secondary"
                            >
                              {risk.severity}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={statusConfig[risk.status].color}
                              variant="secondary"
                            >
                              <StatusIcon className="mr-1 h-3 w-3" />
                              {risk.status.replace('_', ' ')}
                            </Badge>
                          </TableCell>
                          <TableCell>{risk.owner || '-'}</TableCell>
                          <TableCell className="text-muted-foreground">
                            {risk.dueDate
                              ? new Date(risk.dueDate).toLocaleDateString()
                              : '-'}
                          </TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem>View Details</DropdownMenuItem>
                                <DropdownMenuItem>Edit Risk</DropdownMenuItem>
                                <DropdownMenuItem>
                                  <ArrowRight className="mr-2 h-4 w-4" />
                                  Update Status
                                </DropdownMenuItem>
                                <DropdownMenuItem>Assign Owner</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>

              {filteredRisks.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  No risks found matching your criteria.
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
