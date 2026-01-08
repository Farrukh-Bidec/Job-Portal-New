export type Role = 'admin' | 'user' | 'super_admin';

export interface CompanyDetails {
    name: string;
    description: string;
    website?: string;
    verifyEmail: string;
    isVerified: boolean;
}

export interface User {
    id: string;
    name: string;
    email: string;
    password?: string; // In real app, never store plain text. Here for mock login.
    role: Role;
    skills?: string[];
    experience?: string;
    education?: string;
    phone?: string;
    location?: string;
    isBlocked?: boolean;
    onboardingCompleted?: boolean;
    companyDetails?: CompanyDetails;
}

export type JobType = 'Full-time' | 'Part-time' | 'Contract' | 'Freelance' | 'Internship';

export type JobStatus = 'Open' | 'Closed';

export interface Job {
    id: string;
    title: string;
    company: string;
    location: string;
    type: JobType;
    salaryRange: string;
    description: string;
    requirements: string[];
    postedDate: string;
    status: JobStatus;
}

export type ApplicationStatus = 'Pending' | 'Accepted' | 'Rejected';

export interface Application {
    id: string;
    jobId: string;
    userId: string;
    status: ApplicationStatus;
    appliedDate: string;
}
