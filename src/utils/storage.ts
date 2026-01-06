export const STORAGE_KEYS = {
    USERS: 'job_portal_users',
    JOBS: 'job_portal_jobs',
    APPLICATIONS: 'job_portal_applications',
    CURRENT_USER: 'job_portal_current_user',
};

export const getStorageData = <T>(key: string): T | null => {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    } catch (error) {
        console.error(`Error reading ${key} from localStorage`, error);
        return null;
    }
};

export const setStorageData = (key: string, data: any): void => {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error(`Error writing ${key} to localStorage`, error);
    }
};

