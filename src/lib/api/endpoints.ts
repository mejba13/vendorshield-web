import apiClient from './client';
import type {
  User,
  Vendor,
  Assessment,
  Risk,
  Certification,
  MonitoringEvent,
  DashboardStats,
  PaginatedResponse,
  ComplianceControl,
} from '@/types';

// Auth API
export const authApi = {
  login: (email: string, password: string) =>
    apiClient.post<{ access_token: string; refresh_token: string; user: User }>('/auth/login', {
      email,
      password,
    }),

  register: (data: { email: string; password: string; firstName: string; lastName: string; organizationName: string }) =>
    apiClient.post<{ access_token: string; refresh_token: string; user: User }>('/auth/register', data),

  logout: () => apiClient.post('/auth/logout'),

  me: () => apiClient.get<User>('/auth/me'),

  refreshToken: (refreshToken: string) =>
    apiClient.post<{ access_token: string }>('/auth/refresh', { refresh_token: refreshToken }),

  forgotPassword: (email: string) => apiClient.post('/auth/forgot-password', { email }),

  resetPassword: (token: string, password: string) =>
    apiClient.post('/auth/reset-password', { token, password }),
};

// Vendors API
export const vendorsApi = {
  list: (params?: { page?: number; pageSize?: number; search?: string; status?: string; criticality?: string }) =>
    apiClient.get<PaginatedResponse<Vendor>>('/vendors', { params }),

  get: (id: string) => apiClient.get<Vendor>(`/vendors/${id}`),

  create: (data: Partial<Vendor>) => apiClient.post<Vendor>('/vendors', data),

  update: (id: string, data: Partial<Vendor>) => apiClient.put<Vendor>(`/vendors/${id}`, data),

  delete: (id: string) => apiClient.delete(`/vendors/${id}`),

  importCsv: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return apiClient.post<{ imported: number; failed: number }>('/vendors/import', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

// Assessments API
export const assessmentsApi = {
  list: (params?: { page?: number; pageSize?: number; vendorId?: string; status?: string }) =>
    apiClient.get<PaginatedResponse<Assessment>>('/assessments', { params }),

  get: (id: string) => apiClient.get<Assessment>(`/assessments/${id}`),

  create: (data: { vendorId: string; templateId: string; dueDate?: string }) =>
    apiClient.post<Assessment>('/assessments', data),

  update: (id: string, data: Partial<Assessment>) => apiClient.put<Assessment>(`/assessments/${id}`, data),

  submitResponse: (id: string, responses: { questionId: string; answer: string | string[] }[]) =>
    apiClient.post(`/assessments/${id}/responses`, { responses }),

  aiAutoFill: (id: string) => apiClient.post<{ responses: { questionId: string; suggestedAnswer: string }[] }>(
    `/assessments/${id}/ai-autofill`
  ),

  getTemplates: () => apiClient.get<{ id: string; name: string; type: string }[]>('/assessments/templates'),
};

// Risks API
export const risksApi = {
  list: (params?: { page?: number; pageSize?: number; vendorId?: string; severity?: string; status?: string }) =>
    apiClient.get<PaginatedResponse<Risk>>('/risks', { params }),

  get: (id: string) => apiClient.get<Risk>(`/risks/${id}`),

  create: (data: Partial<Risk>) => apiClient.post<Risk>('/risks', data),

  update: (id: string, data: Partial<Risk>) => apiClient.put<Risk>(`/risks/${id}`, data),

  getMatrix: () =>
    apiClient.get<{ likelihood: string; impact: string; count: number; risks: Risk[] }[]>('/risks/matrix'),
};

// Compliance API
export const complianceApi = {
  getCertifications: (vendorId?: string) =>
    apiClient.get<Certification[]>('/compliance/certifications', { params: { vendorId } }),

  addCertification: (data: Partial<Certification>) =>
    apiClient.post<Certification>('/compliance/certifications', data),

  updateCertification: (id: string, data: Partial<Certification>) =>
    apiClient.put<Certification>(`/compliance/certifications/${id}`, data),

  getControls: (framework?: string) =>
    apiClient.get<ComplianceControl[]>('/compliance/controls', { params: { framework } }),

  getExpiringCertifications: (days?: number) =>
    apiClient.get<Certification[]>('/compliance/certifications/expiring', { params: { days } }),
};

// Monitoring API
export const monitoringApi = {
  getEvents: (params?: { vendorId?: string; type?: string; severity?: string; status?: string }) =>
    apiClient.get<PaginatedResponse<MonitoringEvent>>('/monitoring/events', { params }),

  acknowledgeEvent: (id: string) => apiClient.post(`/monitoring/events/${id}/acknowledge`),

  resolveEvent: (id: string, resolution: string) =>
    apiClient.post(`/monitoring/events/${id}/resolve`, { resolution }),

  getVendorSecurityScore: (vendorId: string) =>
    apiClient.get<{ score: number; factors: { name: string; score: number; weight: number }[] }>(
      `/monitoring/vendors/${vendorId}/security-score`
    ),
};

// Dashboard API
export const dashboardApi = {
  getStats: () => apiClient.get<DashboardStats>('/dashboard/stats'),

  getRiskTrends: (days?: number) =>
    apiClient.get<{ date: string; critical: number; high: number; medium: number; low: number }[]>(
      '/dashboard/risk-trends',
      { params: { days } }
    ),

  getRecentActivity: () =>
    apiClient.get<{ type: string; description: string; timestamp: string; vendorId?: string }[]>(
      '/dashboard/activity'
    ),
};
