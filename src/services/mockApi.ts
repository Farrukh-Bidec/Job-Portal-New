import type { User, Job, Application, ApplicationStatus } from '../types';
import { getStorageData, setStorageData, STORAGE_KEYS } from '../utils/storage';

// Seed Admin User
const SEED_ADMIN: User = {
    id: 'admin-1',
    name: 'Admin User',
    email: 'admin@jobportal.com',
    password: 'admin123', // In a real app, this would be hashed
    role: 'admin',
};

// Seed Initial Jobs
const SEED_JOBS: Job[] = [
    {
        id: 'job-1',
        title: 'Senior React Developer',
        company: 'TechCorp Inc.',
        location: 'Remote',
        type: 'Full-time',
        salaryRange: '$120k - $150k',
        description: 'We are looking for an experienced React developer to lead our frontend team.',
        requirements: ['5+ years React', 'TypeScript', 'Node.js knowledge'],
        postedDate: new Date().toISOString(),
        status: 'Open',
    },
    {
        id: 'job-2',
        title: 'Frontend Intern',
        company: 'StartupX',
        location: 'New York, NY',
        type: 'Internship',
        salaryRange: '$20/hr',
        description: 'Great opportunity for fresh grads to learn modern web development.',
        requirements: ['HTML/CSS', 'Basic JavaScript', 'Eager to learn'],
        postedDate: new Date().toISOString(),
        status: 'Open',
    },
];

export const MockApi = {
    initialize: () => {
        const users = getStorageData<User[]>(STORAGE_KEYS.USERS);
        if (!users) {
            setStorageData(STORAGE_KEYS.USERS, [SEED_ADMIN]);
        }

        const jobs = getStorageData<Job[]>(STORAGE_KEYS.JOBS);
        if (!jobs) {
            setStorageData(STORAGE_KEYS.JOBS, SEED_JOBS);
        }

        const apps = getStorageData<Application[]>(STORAGE_KEYS.APPLICATIONS);
        if (!apps) {
            setStorageData(STORAGE_KEYS.APPLICATIONS, []);
        }
    },

    auth: {
        login: (email: string, password: string): User | null => {
            const users = getStorageData<User[]>(STORAGE_KEYS.USERS) || [];
            const user = users.find(u => u.email === email && u.password === password);
            return user || null;
        },
        register: (userData: Omit<User, 'id' | 'role'>) => {
            const users = getStorageData<User[]>(STORAGE_KEYS.USERS) || [];
            if (users.find(u => u.email === userData.email)) {
                throw new Error('User already exists');
            }
            const newUser: User = {
                ...userData,
                id: crypto.randomUUID(),
                role: 'user', // Default role
            };
            users.push(newUser);
            setStorageData(STORAGE_KEYS.USERS, users);
            return newUser;
        },
        updateProfile: (updatedUser: User) => {
            const users = getStorageData<User[]>(STORAGE_KEYS.USERS) || [];
            const index = users.findIndex(u => u.id === updatedUser.id);
            if (index !== -1) {
                users[index] = updatedUser;
                setStorageData(STORAGE_KEYS.USERS, users);
                return updatedUser;
            }
            throw new Error('User not found');
        }
    },

    jobs: {
        getAll: (): Job[] => {
            return getStorageData<Job[]>(STORAGE_KEYS.JOBS) || [];
        },
        create: (jobData: Omit<Job, 'id' | 'postedDate' | 'status'>) => {
            const jobs = getStorageData<Job[]>(STORAGE_KEYS.JOBS) || [];
            const newJob: Job = {
                ...jobData,
                id: crypto.randomUUID(),
                postedDate: new Date().toISOString(),
                status: 'Open',
            };
            jobs.push(newJob);
            setStorageData(STORAGE_KEYS.JOBS, jobs);
            return newJob;
        },
        update: (job: Job) => {
            const jobs = getStorageData<Job[]>(STORAGE_KEYS.JOBS) || [];
            const index = jobs.findIndex(j => j.id === job.id);
            if (index !== -1) {
                jobs[index] = job;
                setStorageData(STORAGE_KEYS.JOBS, jobs);
                return job;
            }
            throw new Error('Job not found');
        },
        delete: (id: string) => {
            const jobs = getStorageData<Job[]>(STORAGE_KEYS.JOBS) || [];
            const filtered = jobs.filter(j => j.id !== id);
            setStorageData(STORAGE_KEYS.JOBS, filtered);
        }
    },

    applications: {
        apply: (jobId: string, userId: string) => {
            const apps = getStorageData<Application[]>(STORAGE_KEYS.APPLICATIONS) || [];
            if (apps.find(a => a.jobId === jobId && a.userId === userId)) {
                throw new Error('Already applied to this job');
            }
            const newApp: Application = {
                id: crypto.randomUUID(),
                jobId,
                userId,
                status: 'Pending',
                appliedDate: new Date().toISOString(),
            };
            apps.push(newApp);
            setStorageData(STORAGE_KEYS.APPLICATIONS, apps);
            return newApp;
        },
        getByUser: (userId: string) => {
            const apps = getStorageData<Application[]>(STORAGE_KEYS.APPLICATIONS) || [];
            return apps.filter(a => a.userId === userId);
        },
        getAll: () => {
            return getStorageData<Application[]>(STORAGE_KEYS.APPLICATIONS) || [];
        },
        updateStatus: (appId: string, status: ApplicationStatus) => {
            const apps = getStorageData<Application[]>(STORAGE_KEYS.APPLICATIONS) || [];
            const index = apps.findIndex(a => a.id === appId);
            if (index !== -1) {
                apps[index].status = status;
                setStorageData(STORAGE_KEYS.APPLICATIONS, apps);
                return apps[index];
            }
            throw new Error('Application not found');
        }
    }
};
