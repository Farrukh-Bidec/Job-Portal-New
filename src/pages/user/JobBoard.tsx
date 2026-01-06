import React, { useState, useEffect } from 'react';
import { MockApi } from '../../services/mockApi';
import type { Job } from '../../types';
import { Link } from 'react-router-dom';
import { Search, MapPin, DollarSign } from 'lucide-react';

const JobBoard: React.FC = () => {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);

    // Filters
    const [searchTerm, setSearchTerm] = useState('');
    const [locationFilter, setLocationFilter] = useState('');
    const [typeFilter, setTypeFilter] = useState<string>('');

    useEffect(() => {
        const allJobs = MockApi.jobs.getAll().filter(j => j.status === 'Open');
        setJobs(allJobs);
        setFilteredJobs(allJobs);
    }, []);

    useEffect(() => {
        let result = jobs;

        if (searchTerm) {
            const lower = searchTerm.toLowerCase();
            result = result.filter(j =>
                j.title.toLowerCase().includes(lower) ||
                j.company.toLowerCase().includes(lower) ||
                j.description.toLowerCase().includes(lower)
            );
        }

        if (locationFilter) {
            result = result.filter(j => j.location.toLowerCase().includes(locationFilter.toLowerCase()));
        }

        if (typeFilter) {
            result = result.filter(j => j.type === typeFilter);
        }

        setFilteredJobs(result);
    }, [searchTerm, locationFilter, typeFilter, jobs]);

    return (
        <div className="space-y-6">
            <div className="bg-white shadow rounded-lg p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Find your next job</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="relative rounded-md shadow-sm">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md border p-2"
                            placeholder="Search jobs..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="relative rounded-md shadow-sm">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <MapPin className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md border p-2"
                            placeholder="Location..."
                            value={locationFilter}
                            onChange={(e) => setLocationFilter(e.target.value)}
                        />
                    </div>
                    <div>
                        <select
                            className="focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md border p-2"
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                        >
                            <option value="">All Job Types</option>
                            <option value="Full-time">Full-time</option>
                            <option value="Part-time">Part-time</option>
                            <option value="Contract">Contract</option>
                            <option value="Freelance">Freelance</option>
                            <option value="Internship">Internship</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredJobs.map((job) => (
                    <div key={job.id} className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow">
                        <div className="p-5">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <h3 className="text-lg font-medium text-indigo-600 truncate">{job.title}</h3>
                                    <p className="mt-1 text-sm text-gray-500">{job.company}</p>
                                </div>
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                                    {job.type}
                                </span>
                            </div>
                            <div className="mt-4">
                                <div className="flex items-center text-sm text-gray-500">
                                    <MapPin className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                                    {job.location}
                                </div>
                                <div className="flex items-center text-sm text-gray-500 mt-2">
                                    <DollarSign className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                                    {job.salaryRange}
                                </div>
                            </div>
                            <div className="mt-4">
                                <Link
                                    to={`/jobs/${job.id}`}
                                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
                                >
                                    View Details
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
                {filteredJobs.length === 0 && (
                    <div className="col-span-full text-center py-10 text-gray-500">
                        No jobs found matching your criteria.
                    </div>
                )}
            </div>
        </div>
    );
};
export default JobBoard;
