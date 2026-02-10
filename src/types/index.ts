// User & Authentication Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  organizationId: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export type UserRole = 'admin' | 'analyst' | 'viewer' | 'compliance_manager';

export interface Organization {
  id: string;
  name: string;
  domain: string;
  plan: 'starter' | 'professional' | 'enterprise';
  settings: OrganizationSettings;
  createdAt: string;
}

export interface OrganizationSettings {
  riskThresholds: {
    critical: number;
    high: number;
    medium: number;
  };
  notifications: {
    email: boolean;
    slack: boolean;
  };
}

// Vendor Types
export interface Vendor {
  id: string;
  name: string;
  domain: string;
  description?: string;
  category: VendorCategory;
  criticality: CriticalityLevel;
  status: VendorStatus;
  riskScore: number;
  dataClassification: DataClassification;
  contacts: VendorContact[];
  certifications: Certification[];
  lastAssessmentDate?: string;
  nextAssessmentDate?: string;
  createdAt: string;
  updatedAt: string;
}

export type VendorCategory =
  | 'cloud_services'
  | 'saas'
  | 'infrastructure'
  | 'security'
  | 'data_processing'
  | 'professional_services'
  | 'other';

export type CriticalityLevel = 'critical' | 'high' | 'medium' | 'low';

export type VendorStatus = 'active' | 'pending_review' | 'under_assessment' | 'inactive' | 'terminated';

export type DataClassification = 'public' | 'internal' | 'confidential' | 'restricted';

export interface VendorContact {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: string;
  isPrimary: boolean;
}

// Assessment Types
export interface Assessment {
  id: string;
  vendorId: string;
  vendor?: Vendor;
  templateId: string;
  template?: QuestionnaireTemplate;
  status: AssessmentStatus;
  assignedTo?: string;
  dueDate?: string;
  completedDate?: string;
  riskScore?: number;
  responses: QuestionnaireResponse[];
  createdAt: string;
  updatedAt: string;
}

export type AssessmentStatus =
  | 'draft'
  | 'in_progress'
  | 'pending_review'
  | 'completed'
  | 'expired';

export interface QuestionnaireTemplate {
  id: string;
  name: string;
  description?: string;
  type: 'sig' | 'caiq' | 'custom';
  version: string;
  questions: Question[];
  isActive: boolean;
}

export interface Question {
  id: string;
  section: string;
  text: string;
  type: 'yes_no' | 'multiple_choice' | 'text' | 'file_upload';
  options?: string[];
  required: boolean;
  weight: number;
  controlMapping?: string[];
}

export interface QuestionnaireResponse {
  questionId: string;
  answer: string | string[];
  evidence?: string[];
  aiSuggested?: boolean;
  notes?: string;
}

// Risk Types
export interface Risk {
  id: string;
  vendorId: string;
  vendor?: Vendor;
  title: string;
  description: string;
  category: RiskCategory;
  severity: CriticalityLevel;
  likelihood: 'very_likely' | 'likely' | 'possible' | 'unlikely' | 'rare';
  impact: 'catastrophic' | 'major' | 'moderate' | 'minor' | 'insignificant';
  status: RiskStatus;
  mitigationPlan?: string;
  owner?: string;
  dueDate?: string;
  source: 'assessment' | 'monitoring' | 'manual' | 'ai_detected';
  createdAt: string;
  updatedAt: string;
}

export type RiskCategory =
  | 'security'
  | 'compliance'
  | 'operational'
  | 'financial'
  | 'reputational'
  | 'strategic';

export type RiskStatus = 'open' | 'in_progress' | 'mitigated' | 'accepted' | 'closed';

// Compliance Types
export interface Certification {
  id: string;
  vendorId: string;
  type: CertificationType;
  issuer?: string;
  issueDate: string;
  expirationDate: string;
  documentUrl?: string;
  status: 'valid' | 'expiring_soon' | 'expired';
}

export type CertificationType =
  | 'soc2_type1'
  | 'soc2_type2'
  | 'iso27001'
  | 'hipaa'
  | 'pci_dss'
  | 'gdpr'
  | 'other';

export interface ComplianceControl {
  id: string;
  framework: string;
  controlId: string;
  title: string;
  description: string;
  status: 'compliant' | 'non_compliant' | 'partial' | 'not_applicable';
  vendorsCovered: number;
  totalVendors: number;
}

// Monitoring Types
export interface MonitoringEvent {
  id: string;
  vendorId: string;
  vendor?: Vendor;
  type: MonitoringEventType;
  severity: CriticalityLevel;
  title: string;
  description: string;
  source: string;
  detectedAt: string;
  status: 'new' | 'acknowledged' | 'investigating' | 'resolved' | 'false_positive';
  metadata?: Record<string, unknown>;
}

export type MonitoringEventType =
  | 'ssl_expiry'
  | 'dns_change'
  | 'breach_detected'
  | 'vulnerability_found'
  | 'certificate_issue'
  | 'security_rating_change'
  | 'news_alert';

// Dashboard Types
export interface DashboardStats {
  totalVendors: number;
  vendorsByStatus: Record<VendorStatus, number>;
  vendorsByCriticality: Record<CriticalityLevel, number>;
  activeRisks: number;
  risksBySeverity: Record<CriticalityLevel, number>;
  pendingAssessments: number;
  expiringCertifications: number;
  averageRiskScore: number;
  recentAlerts: MonitoringEvent[];
  complianceCoverage: number;
}

export interface RiskTrend {
  date: string;
  critical: number;
  high: number;
  medium: number;
  low: number;
}

// API Response Types
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiError {
  message: string;
  code: string;
  details?: Record<string, unknown>;
}
