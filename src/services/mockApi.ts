import type { User, Job, Application, ApplicationStatus } from '../types';
import { getStorageData, setStorageData, STORAGE_KEYS } from '../utils/storage';

const generateId = () => {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return crypto.randomUUID();
    }
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
};

// Seed Admin User
const SEED_ADMIN: User = {
    id: 'admin-1',
    name: 'Admin User',
    email: 'admin@jobportal.com',
    password: 'admin123',
    role: 'admin',
    onboardingCompleted: true,
    companyDetails: {
        name: 'TechCorp Inc.',
        description: 'Leading tech company',
        verifyEmail: 'admin@jobportal.com',
        isVerified: true
    }
};

const SEED_SUPER_ADMIN: User = {
    id: 'super-1',
    name: 'Super Admin',
    email: 'super@jobportal.com',
    password: 'super123',
    role: 'super_admin',
    onboardingCompleted: true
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
        console.log('Initializing MockApi');
        let users = getStorageData<User[]>(STORAGE_KEYS.USERS) || [];

        // Ensure SEED_ADMIN exists
        if (!users.find(u => u.email === SEED_ADMIN.email)) {
            users.push(SEED_ADMIN);
        }

        // Ensure SEED_SUPER_ADMIN exists
        if (!users.find(u => u.email === SEED_SUPER_ADMIN.email)) {
            users.push(SEED_SUPER_ADMIN);
        }

        setStorageData(STORAGE_KEYS.USERS, users);

        const jobs = getStorageData<Job[]>(STORAGE_KEYS.JOBS);
        console.log('Existing jobs', jobs);
        if (!jobs || jobs.length === 0) {
            console.log('Setting seed jobs');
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
                id: generateId(),
                role: 'user', // Default role
                onboardingCompleted: false,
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
        },
        getAllUsers: () => {
            return getStorageData<User[]>(STORAGE_KEYS.USERS) || [];
        },
        blockUser: (userId: string) => {
            const users = getStorageData<User[]>(STORAGE_KEYS.USERS) || [];
            const index = users.findIndex(u => u.id === userId);
            if (index !== -1) {
                users[index].isBlocked = true;
                setStorageData(STORAGE_KEYS.USERS, users);
                return users[index];
            }
            throw new Error('User not found');
        },
        unblockUser: (userId: string) => {
            const users = getStorageData<User[]>(STORAGE_KEYS.USERS) || [];
            const index = users.findIndex(u => u.id === userId);
            if (index !== -1) {
                users[index].isBlocked = false;
                setStorageData(STORAGE_KEYS.USERS, users);
                return users[index];
            }
            throw new Error('User not found');
        }
    },

    jobs: {
        getAll: (): Job[] => {
            return getStorageData<Job[]>(STORAGE_KEYS.JOBS) || [];
        },
        create: (jobData: Omit<Job, 'id' | 'postedDate'>) => {
            const jobs = getStorageData<Job[]>(STORAGE_KEYS.JOBS) || [];
            const newJob: Job = {
                ...jobData,
                id: generateId(),
                postedDate: new Date().toISOString(),
                status: jobData.status || 'Open',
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
                id: generateId(),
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
