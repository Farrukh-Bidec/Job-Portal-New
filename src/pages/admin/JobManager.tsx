import React, { useState, useEffect } from 'react';
import { MockApi } from '../../services/mockApi';
import type { Job, JobType, JobStatus } from '../../types';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';

// export const JobManager: React.FC = () => {
const JobManager: React.FC = () => {
    const { showToast } = useToast();
    const { user } = useAuth();
    const [jobs, setJobs] = useState<Job[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingJob, setEditingJob] = useState<Job | null>(null);

    // Form State
    const [formData, setFormData] = useState<Partial<Job>>({
        title: '',
        company: '',
        location: '',
        type: 'Full-time',
        salaryRange: '',
        description: '',
        requirements: [],
        status: 'Open'
    });

    const [reqInput, setReqInput] = useState('');

    useEffect(() => {
        loadJobs();
    }, []);

    const loadJobs = () => {
        const j = MockApi.jobs.getAll();
        console.log('Loaded jobs', j);
        setJobs(j);
    };

    const handleOpenModal = (job?: Job) => {
        if (job) {
            setEditingJob(job);
            setFormData(job);
        } else {
            setEditingJob(null);
            setFormData({
                title: '',
                company: user?.companyDetails?.name || '',
                location: user?.location || '',
                type: 'Full-time',
                salaryRange: '',
                description: '',
                requirements: [],
                status: 'Open'
            });
        }
        setIsModalOpen(true);
    };

    const handleDelete = (id: string) => {
        try {
            MockApi.jobs.delete(id);
            showToast('Job deleted successfully', 'success');
            loadJobs();
        } catch (error) {
            showToast('Failed to delete job', 'error');
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingJob) {
                // Ensure ID and postedDate are preserved
                const updatedJob = {
                    ...editingJob,
                    ...formData,
                    id: editingJob.id,
                    postedDate: editingJob.postedDate
                } as Job;
                MockApi.jobs.update(updatedJob);
                showToast('Job updated successfully', 'success');
            } else {
                MockApi.jobs.create(formData as any);
                showToast('Job posted successfully', 'success');
            }
            setIsModalOpen(false);
            loadJobs();
        } catch (error: any) {
            showToast(error.message || 'Failed to save job', 'error');
        }
    };

    const handleAddRequirement = () => {
        if (reqInput.trim()) {
            setFormData(prev => ({
                ...prev,
                requirements: [...(prev.requirements || []), reqInput.trim()]
            }));
            setReqInput('');
        }
    };

    const removeRequirement = (index: number) => {
        setFormData(prev => ({
            ...prev,
            requirements: prev.requirements?.filter((_, i) => i !== index)
        }));
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-semibold text-gray-900">Manage Jobs</h1>
                <button
                    onClick={() => handleOpenModal()}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700"
                >
                    <Plus className="h-4 w-4 mr-2" />
                    Post New Job
                </button>
            </div>

            <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <ul className="divide-y divide-gray-200">
                    {jobs.map((job) => (
                        <li key={job.id}>
                            <div className="px-4 py-4 sm:px-6">
                                <div className="flex items-center justify-between">
                                    <div className="truncate">
                                        <div className="flex text-sm">
                                            <p className="font-medium text-indigo-600 truncate">{job.title}</p>
                                            <p className="ml-1 flex-shrink-0 font-normal text-gray-500">at {job.company}</p>
                                        </div>
                                        <div className="mt-2 flex">
                                            <div className="flex items-center text-sm text-gray-500">
                                                <p>{job.location} • {job.type} • {job.salaryRange}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="ml-2 flex-shrink-0 flex space-x-2">
                                        <button onClick={() => handleOpenModal(job)} className="text-gray-400 hover:text-indigo-600">
                                            <Edit2 className="h-5 w-5" />
                                        </button>
                                        <button onClick={() => handleDelete(job.id)} className="text-gray-400 hover:text-red-600">
                                            <Trash2 className="h-5 w-5" />
                                        </button>
                                    </div>
                                </div>
                                <div className="mt-2">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${job.status === 'Open' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                        {job.status}
                                    </span>
                                </div>
                            </div>
                        </li>
                    ))}
                    {jobs.length === 0 && (
                        <div className="p-4 text-center text-gray-500">No jobs found. Create one!</div>
                    )}
                </ul>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed z-10 inset-0 overflow-y-auto">
                    <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"></div>
                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>
                        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full">
                            <form onSubmit={handleSubmit}>
                                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                                    <div className="flex justify-between items-center mb-4">
                                        <h3 className="text-lg leading-6 font-medium text-gray-900">{editingJob ? 'Edit Job' : 'Create Job'}</h3>
                                        <button type="button" onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-500">
                                            <X className="h-6 w-6" />
                                        </button>
                                    </div>

                                    <div className="space-y-4">
                                        <input
                                            type="text" placeholder="Job Title" required
                                            className="w-full border-gray-300 rounded-md shadow-sm border p-2"
                                            value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })}
                                        />
                                        <input
                                            type="text" placeholder="Company" 
                                            className="w-full border-gray-300 rounded-md shadow-sm border p-2"
                                            value={formData.company} onChange={e => setFormData({ ...formData, company: e.target.value })}
                                        />
                                        <div className="grid grid-cols-2 gap-4">
                                            <input
                                                type="text" placeholder="Location" 
                                                className="w-full border-gray-300 rounded-md shadow-sm border p-2"
                                                value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })}
                                            />
                                            <input
                                                type="text" placeholder="Salary Range" required
                                                className="w-full border-gray-300 rounded-md shadow-sm border p-2"
                                                value={formData.salaryRange} onChange={e => setFormData({ ...formData, salaryRange: e.target.value })}
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <select
                                                className="w-full border-gray-300 rounded-md shadow-sm border p-2"
                                                value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value as JobType })}
                                            >
                                                <option>Full-time</option>
                                                <option>Part-time</option>
                                                <option>Contract</option>
                                                <option>Freelance</option>
                                                <option>Internship</option>
                                            </select>
                                            <select
                                                className="w-full border-gray-300 rounded-md shadow-sm border p-2"
                                                value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value as JobStatus })}
                                            >
                                                <option>Open</option>
                                                <option>Closed</option>
                                            </select>
                                        </div>

                                        <textarea
                                            placeholder="Job Description" required rows={4}
                                            className="w-full border-gray-300 rounded-md shadow-sm border p-2"
                                            value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })}
                                        />

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Requirements</label>
                                            <div className="flex mt-1">
                                                <input
                                                    type="text"
                                                    className="flex-1 border-gray-300 rounded-l-md shadow-sm border p-2"
                                                    value={reqInput} onChange={e => setReqInput(e.target.value)}
                                                    onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddRequirement())}
                                                />
                                                <button type="button" onClick={handleAddRequirement} className="bg-gray-100 px-4 border border-l-0 border-gray-300 rounded-r-md hover:bg-gray-200">Add</button>
                                            </div>
                                            <div className="mt-2 flex flex-wrap gap-2">
                                                {formData.requirements?.map((req, idx) => (
                                                    <span key={idx} className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-indigo-100 text-indigo-700">
                                                        {req}
                                                        <button type="button" onClick={() => removeRequirement(idx)} className="ml-1 text-indigo-500 hover:text-indigo-900"><X className="h-3 w-3" /></button>
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                                    <button
                                        type="submit"
                                        className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none sm:ml-3 sm:w-auto sm:text-sm"
                                    >
                                        {editingJob ? 'Update' : 'Create'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
export default JobManager;
