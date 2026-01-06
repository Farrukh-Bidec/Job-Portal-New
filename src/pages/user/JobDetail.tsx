import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { MockApi } from '../../services/mockApi';
import { useAuth } from '../../context/AuthContext';
import type { Job } from '../../types';
import { MapPin, DollarSign, Briefcase, Calendar, CheckCircle } from 'lucide-react';

const JobDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    // const navigate = useNavigate();
    const { user } = useAuth();
    const [job, setJob] = useState<Job | null>(null);
    const [alreadyApplied, setAlreadyApplied] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    useEffect(() => {
        if (id) {
            const allJobs = MockApi.jobs.getAll();
            const foundJob = allJobs.find(j => j.id === id);
            setJob(foundJob || null);

            if (user && foundJob) {
                const apps = MockApi.applications.getByUser(user.id);
                setAlreadyApplied(apps.some(a => a.jobId === foundJob.id));
            }
        }
    }, [id, user]);

    const handleApply = () => {
        if (!job || !user) return;

        try {
            MockApi.applications.apply(job.id, user.id);
            setAlreadyApplied(true);
            setSuccessMsg('Application submitted successfully!');
            setErrorMsg('');
        } catch (err: any) {
            setErrorMsg(err.message);
            setSuccessMsg('');
        }
    };

    if (!job) return <div className="p-8 text-center text-gray-500">Job not found.</div>;

    return (
        <div className="bg-white shadow overflow-hidden sm:rounded-lg max-w-4xl mx-auto">
            <div className="px-4 py-5 sm:px-6 flex justify-between items-start">
                <div>
                    <h3 className="text-2xl leading-6 font-bold text-gray-900">{job.title}</h3>
                    <p className="mt-1 max-w-2xl text-sm text-gray-500">{job.company}</p>
                </div>
                {alreadyApplied ? (
                    <span className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-green-700 bg-green-100">
                        <CheckCircle className="mr-2 h-4 w-4" /> Applied
                    </span>
                ) : (
                    <button
                        onClick={handleApply}
                        disabled={job.status !== 'Open'}
                        className={`inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white 
                          ${job.status === 'Open' ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-gray-400 cursor-not-allowed'}`}
                    >
                        {job.status === 'Open' ? 'Apply Now' : 'Closed'}
                    </button>
                )}
            </div>

            {successMsg && (
                <div className="px-4 py-2 bg-green-50 border-l-4 border-green-400">
                    <p className="text-sm text-green-700">{successMsg}</p>
                </div>
            )}
            {errorMsg && (
                <div className="px-4 py-2 bg-red-50 border-l-4 border-red-400">
                    <p className="text-sm text-red-700">{errorMsg}</p>
                </div>
            )}

            <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
                <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
                    <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500 flex items-center">
                            <MapPin className="h-4 w-4 mr-1" /> Location
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">{job.location}</dd>
                    </div>
                    <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500 flex items-center">
                            <DollarSign className="h-4 w-4 mr-1" /> Salary
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">{job.salaryRange}</dd>
                    </div>
                    <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500 flex items-center">
                            <Briefcase className="h-4 w-4 mr-1" /> Type
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">{job.type}</dd>
                    </div>
                    <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500 flex items-center">
                            <Calendar className="h-4 w-4 mr-1" /> Posted
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">{new Date(job.postedDate).toLocaleDateString()}</dd>
                    </div>
                    <div className="sm:col-span-2">
                        <dt className="text-sm font-medium text-gray-500">Description</dt>
                        <dd className="mt-1 text-sm text-gray-900 whitespace-pre-line">{job.description}</dd>
                    </div>
                    <div className="sm:col-span-2">
                        <dt className="text-sm font-medium text-gray-500">Requirements</dt>
                        <dd className="mt-1 text-sm text-gray-900">
                            <ul className="list-disc pl-5 space-y-1">
                                {job.requirements.map((req, idx) => (
                                    <li key={idx}>{req}</li>
                                ))}
                            </ul>
                        </dd>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default JobDetail;
