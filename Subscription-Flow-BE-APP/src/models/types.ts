export interface User {
  uid: string;
  email: string;
  displayName: string;
  role: 'employee' | 'department-head' | 'finance';
  department?: string;
}

export interface Subscription {
  id: string;
  vendorName: string;
  amount: number;
  currency: string;
  frequency: 'monthly' | 'quarterly' | 'yearly';
  startDate: Date;
  endDate: Date;
  renewalType: 'automatic' | 'manual';
  department: string;
  pocName: string;
  status: 'active' | 'expired' | 'upcoming';
  createdAt: Date;
  updatedAt: Date;
}

export interface Approval {
  id: string;
  subscriptionId: string;
  requestedBy: string;
  status: 'pending' | 'approved' | 'rejected' | 'info-requested';
  currentLevel: 'department-head' | 'finance';
  history: ApprovalHistory[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ApprovalHistory {
  level: 'department-head' | 'finance';
  status: 'approved' | 'rejected' | 'info-requested';
  comment?: string;
  updatedBy: string;
  updatedAt: Date;
}