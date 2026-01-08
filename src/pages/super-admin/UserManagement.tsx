import { useState, useEffect } from 'react';
import { MockApi } from '../../services/mockApi';
import type { User } from '../../types';
import { Search, Ban, CheckCircle, Building2, User as UserIcon } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const UserManagement = () => {
    const { showToast } = useToast();
    const [users, setUsers] = useState<User[]>([]);
    const [filter, setFilter] = useState<'all' | 'admin' | 'user'>('all');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = () => {
        const allUsers = MockApi.auth.getAllUsers();
        // Filter out super admins from being managed here for safety
        setUsers(allUsers.filter(u => u.role !== 'super_admin'));
    };

    const handleToggleBlock = (userId: string, isBlocked: boolean) => {
        try {
            if (isBlocked) {
                MockApi.auth.unblockUser(userId);
                showToast('User unblocked successfully', 'success');
            } else {
                MockApi.auth.blockUser(userId);
                showToast('User blocked successfully', 'success');
            }
            loadUsers(); // Refresh list
        } catch (error: any) {
            showToast(error.message || 'Failed to toggle block status', 'error');
        }
    };

    const filteredUsers = users.filter(user => {
        const matchesRole = filter === 'all' || user.role === filter;
        const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.companyDetails?.name.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesRole && matchesSearch;
    });

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">User & Company Management</h1>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search by name, email, or company..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-shadow"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'all' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                        All
                    </button>
                    <button
                        onClick={() => setFilter('admin')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'admin' ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'}`}
                    >
                        Companies
                    </button>
                    <button
                        onClick={() => setFilter('user')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'user' ? 'bg-green-600 text-white' : 'bg-green-50 text-green-600 hover:bg-green-100'}`}
                    >
                        Job Seekers
                    </button>
                </div>
            </div>

            {/* Users List */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">User / Company</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Role</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredUsers.length > 0 ? (
                                filteredUsers.map(user => (
                                    <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${user.role === 'admin' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}>
                                                    {user.role === 'admin' ? <Building2 size={20} /> : <UserIcon size={20} />}
                                                </div>
                                                <div>
                                                    <div className="font-medium text-gray-900">{user.name}</div>
                                                    <div className="text-sm text-gray-500">{user.email}</div>
                                                    {user.companyDetails && (
                                                        <div className="text-xs text-blue-600 mt-0.5">{user.companyDetails.name}</div>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${user.role === 'admin'
                                                ? 'bg-blue-50 text-blue-700 border-blue-100'
                                                : 'bg-green-50 text-green-700 border-green-100'
                                                }`}>
                                                {user.role === 'admin' ? 'Employer' : 'Job Seeker'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${user.isBlocked
                                                ? 'bg-red-50 text-red-700 border-red-100'
                                                : 'bg-teal-50 text-teal-700 border-teal-100'
                                                }`}>
                                                {user.isBlocked ? (
                                                    <><Ban size={12} /> Blocked</>
                                                ) : (
                                                    <><CheckCircle size={12} /> Active</>
                                                )}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => handleToggleBlock(user.id, !!user.isBlocked)}
                                                className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${user.isBlocked
                                                    ? 'border-gray-300 text-gray-700 hover:bg-gray-50'
                                                    : 'border-red-200 text-red-600 hover:bg-red-50'
                                                    }`}
                                            >
                                                {user.isBlocked ? 'Unblock' : 'Block Access'}
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                                        No users found matching your search.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default UserManagement;
