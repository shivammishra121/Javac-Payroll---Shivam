import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import api from '../utils/api';
import {
    UserPlus,
    Search,
    MoreHorizontal,
    Mail,
    Phone,
    BadgeCheck,
    Trash2,
    Edit2,
    MapPin,
    CreditCard,
    FileText,
    Hash,
    X
} from 'lucide-react';

const People = () => {
    const [users, setUsers] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUserId, setEditingUserId] = useState(null);
    const [newUser, setNewUser] = useState({
        name: '',
        email: '',
        employeeId: '',
        designation: '',
        department: '',
        location: '',
        joiningDate: '',
        bankName: '',
        accountNumber: '',
        pan: '',
        uan: '',
        pfNumber: ''
    });

    const resetForm = () => {
        setNewUser({
            name: '',
            email: '',
            employeeId: '',
            designation: '',
            department: '',
            location: '',
            joiningDate: '',
            bankName: '',
            accountNumber: '',
            pan: '',
            uan: '',
            pfNumber: ''
        });
        setEditingUserId(null);
    };

    const fetchUsers = async () => {
        try {
            const response = await api.get('/employees');
            setUsers(response.data);
            localStorage.setItem('javac_users', JSON.stringify(response.data));
        } catch (error) {
            console.error('Error fetching users:', error);
            const savedUsers = localStorage.getItem('javac_users');
            if (savedUsers) setUsers(JSON.parse(savedUsers));
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleAddUser = async (e) => {
        e.preventDefault();

        try {
            if (editingUserId) {
                await api.put(`/employees/${editingUserId}`, newUser);
                Swal.fire({
                    icon: 'success',
                    title: 'Successfully Updated',
                    text: 'Employee record has been saved.',
                    timer: 2000,
                    showConfirmButton: false,
                    customClass: {
                        popup: 'rounded-2xl border-none shadow-xl',
                        title: 'text-xl font-bold',
                    }
                });
            } else {
                await api.post('/employees', newUser);
                Swal.fire({
                    icon: 'success',
                    title: 'Employee Added',
                    text: 'New profile created successfully.',
                    timer: 2000,
                    showConfirmButton: false,
                    customClass: {
                        popup: 'rounded-2xl border-none shadow-xl',
                        title: 'text-xl font-bold',
                    }
                });
            }
            fetchUsers();
            setIsModalOpen(false);
            resetForm();
        } catch (error) {
            Swal.fire('Error', error.response?.data?.error || 'Operation failed', 'error');
        }
    };

    const handleEditClick = (user) => {
        // Format date to YYYY-MM-DD for the date input
        const formattedDate = user.joiningDate ? new Date(user.joiningDate).toISOString().split('T')[0] : '';
        setNewUser({ ...user, joiningDate: formattedDate });
        setEditingUserId(user.id);
        setIsModalOpen(true);
    };

    const deleteUser = (id) => {
        Swal.fire({
            title: 'Delete Employee?',
            text: "This action cannot be undone.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#1e293b',
            cancelButtonColor: '#ef4444',
            confirmButtonText: 'Confirm Delete',
            padding: '1.5rem',
            customClass: {
                popup: 'rounded-2xl border-none shadow-xl',
                title: 'text-xl font-bold',
                confirmButton: 'px-6 py-2 rounded-lg font-bold',
                cancelButton: 'px-6 py-2 rounded-lg font-bold'
            }
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await api.delete(`/employees/${id}`);
                    fetchUsers();
                    Swal.fire({
                        title: 'Removed!',
                        text: 'Employee data has been deleted.',
                        icon: 'success',
                        timer: 1500,
                        showConfirmButton: false
                    });
                } catch (error) {
                    Swal.fire('Error', 'Failed to delete employee', 'error');
                }
            }
        });
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 mb-2">Employee Management</h1>
                    <p className="text-gray-500 font-medium">Manage and track your organization personnel.</p>
                </div>
                <button
                    onClick={() => { resetForm(); setIsModalOpen(true); }}
                    className="flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-md hover:bg-blue-700 transition-all active:scale-95"
                >
                    <UserPlus className="w-5 h-5 mr-2" />
                    Add Employee
                </button>
            </div>

            {/* Content Table */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-white">
                    <div className="relative w-full max-w-sm">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by name, ID or department..."
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-xl text-sm focus:ring-1 focus:ring-blue-100 outline-none transition-all placeholder:text-gray-300"
                        />
                    </div>
                    <div className="flex items-center space-x-2">
                        <button className="p-2 text-gray-400 hover:text-gray-600 bg-gray-50 rounded-lg">
                            <MoreHorizontal className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto min-h-[400px]">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50">
                                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Employee Profile</th>
                                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Job Details</th>
                                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Location</th>
                                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Joining Date</th>
                                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {users.map((user) => (
                                <tr key={user.id} className="hover:bg-gray-50/30 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-9 h-9 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm">
                                                {user.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-gray-800 leading-none mb-1">{user.name}</p>
                                                <p className="text-[11px] text-gray-400 font-medium">{user.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-sm font-bold text-gray-800 leading-none mb-1">{user.employeeId}</p>
                                        <p className="text-[11px] text-gray-400 font-medium uppercase">{user.designation} • {user.department}</p>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-bold text-gray-600">
                                        <div className="flex items-center">
                                            <MapPin className="w-3 h-3 mr-1.5 text-gray-300" />
                                            <span className="text-[13px]">{user.location || 'N/A'}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-[13px] font-bold text-gray-600">
                                        {user.joiningDate ? (() => {
                                            const d = new Date(user.joiningDate);
                                            return `${String(d.getDate()).padStart(2, '0')}-${String(d.getMonth() + 1).padStart(2, '0')}-${d.getFullYear()}`;
                                        })() : 'N/A'}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end space-x-1">
                                            <button
                                                onClick={() => handleEditClick(user)}
                                                className="p-2 text-blue-600 bg-white hover:bg-blue-50 rounded-lg transition-all shadow-sm border border-gray-100"
                                                title="Edit Employee"
                                            >
                                                <Edit2 className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => deleteUser(user.id)}
                                                className="p-2 text-red-600 bg-white hover:bg-red-50 rounded-lg transition-all shadow-sm border border-gray-100"
                                                title="Delete Employee"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {users.length === 0 && (
                        <div className="py-20 text-center">
                            <p className="text-gray-300 font-bold uppercase tracking-widest text-xs">No records available</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Refined Modal UI (Matches Reference) */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/30 backdrop-blur-[2px]">
                    <div className="bg-white rounded-xl w-full max-w-4xl relative shadow-2xl animate-in zoom-in duration-300 flex flex-col max-h-[90vh]">
                        {/* Modal Header */}
                        <div className="px-8 py-4 border-b border-gray-100 flex items-center justify-between bg-white rounded-t-xl sticky top-0 z-10">
                            <h2 className="text-lg font-bold text-gray-800">
                                {editingUserId ? 'Edit Employee Details' : 'Add New Employee Profile'}
                            </h2>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-full transition-all"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Modal Body (Scrollable) */}
                        <div className="p-8 overflow-y-auto custom-scrollbar flex-1">
                            <form onSubmit={handleAddUser} id="employeeForm" className="space-y-10">
                                {/* Section 1: Personal & Primary Details */}
                                <section>
                                    <div className="mb-6">
                                        <h3 className="text-sm font-bold text-gray-800 mb-1">Personal Details</h3>
                                        <div className="h-[2px] w-28 bg-blue-600 rounded-full"></div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-gray-500">Full Name</label>
                                            <input
                                                required
                                                type="text"
                                                value={newUser.name}
                                                onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                                                placeholder="Enter Full Name"
                                                className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-400 outline-none text-sm font-medium transition-all"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-gray-500">Email Address</label>
                                            <input
                                                required
                                                type="email"
                                                value={newUser.email}
                                                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                                                placeholder="example@company.com"
                                                className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-400 outline-none text-sm font-medium transition-all"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-gray-500">Employee ID</label>
                                            <input
                                                required
                                                type="text"
                                                value={newUser.employeeId}
                                                onChange={(e) => setNewUser({ ...newUser, employeeId: e.target.value })}
                                                placeholder="PE-XXXX"
                                                className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-400 outline-none text-sm font-medium transition-all"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-gray-500">Designation</label>
                                            <input
                                                required
                                                type="text"
                                                value={newUser.designation}
                                                onChange={(e) => setNewUser({ ...newUser, designation: e.target.value })}
                                                placeholder="Select Position"
                                                className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-400 outline-none text-sm font-medium transition-all"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-gray-500">Department</label>
                                            <select
                                                required
                                                value={newUser.department}
                                                onChange={(e) => setNewUser({ ...newUser, department: e.target.value })}
                                                className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-400 outline-none text-sm font-medium transition-all appearance-none cursor-pointer"
                                            >
                                                <option value="">Select Department</option>
                                                <option value="Engineering">Engineering</option>
                                                <option value="Design">Design</option>
                                                <option value="Sales">Sales</option>
                                                <option value="HR">HR</option>
                                                <option value="Operations">Operations</option>
                                            </select>
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-gray-500">Joining Date</label>
                                            <input
                                                required
                                                type="date"
                                                value={newUser.joiningDate}
                                                onChange={(e) => setNewUser({ ...newUser, joiningDate: e.target.value })}
                                                className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-400 outline-none text-sm font-medium transition-all"
                                            />
                                        </div>
                                    </div>
                                </section>

                                {/* Section 2: Work Location Details */}
                                <section>
                                    <div className="mb-6">
                                        <h3 className="text-sm font-bold text-gray-800 mb-1">Work Location</h3>
                                        <div className="h-[2px] w-28 bg-blue-600 rounded-full"></div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-gray-500">Base Location</label>
                                            <input
                                                required
                                                type="text"
                                                value={newUser.location}
                                                onChange={(e) => setNewUser({ ...newUser, location: e.target.value })}
                                                placeholder="Enter City Name"
                                                className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-400 outline-none text-sm font-medium transition-all"
                                            />
                                        </div>
                                    </div>
                                </section>

                                {/* Section 3: Financial Assets & Compliance */}
                                <section>
                                    <div className="mb-6">
                                        <h3 className="text-sm font-bold text-gray-800 mb-1">Bank & Compliance Details</h3>
                                        <div className="h-[2px] w-28 bg-blue-600 rounded-full"></div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-gray-500">Bank Name</label>
                                            <input
                                                required
                                                type="text"
                                                value={newUser.bankName}
                                                onChange={(e) => setNewUser({ ...newUser, bankName: e.target.value })}
                                                placeholder="Instituion Name"
                                                className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-400 outline-none text-sm font-medium transition-all"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-gray-500">Account Number</label>
                                            <input
                                                required
                                                type="text"
                                                value={newUser.accountNumber}
                                                onChange={(e) => setNewUser({ ...newUser, accountNumber: e.target.value })}
                                                placeholder="Enter Account Number"
                                                className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-400 outline-none text-sm font-medium transition-all"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-gray-500">PAN Number</label>
                                            <input
                                                required
                                                type="text"
                                                value={newUser.pan}
                                                onChange={(e) => setNewUser({ ...newUser, pan: e.target.value })}
                                                placeholder="Permanent Account No"
                                                className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-400 outline-none text-sm font-medium transition-all"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-gray-500">UAN Number</label>
                                            <input
                                                required
                                                type="text"
                                                value={newUser.uan}
                                                onChange={(e) => setNewUser({ ...newUser, uan: e.target.value })}
                                                placeholder="Universal Acct No"
                                                className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-400 outline-none text-sm font-medium transition-all"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-gray-500">PF Number</label>
                                            <input
                                                required
                                                type="text"
                                                value={newUser.pfNumber}
                                                onChange={(e) => setNewUser({ ...newUser, pfNumber: e.target.value })}
                                                placeholder="EPF Registration No"
                                                className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-400 outline-none text-sm font-medium transition-all"
                                            />
                                        </div>
                                    </div>
                                </section>
                            </form>
                        </div>

                        {/* Modal Footer */}
                        <div className="px-8 py-5 border-t border-gray-100 bg-gray-50/50 flex items-center justify-end space-x-3 rounded-b-xl sticky bottom-0 z-10 w-full">
                            <button
                                type="button"
                                onClick={() => setIsModalOpen(false)}
                                className="px-6 py-2.5 text-sm font-bold text-gray-500 hover:text-gray-700 hover:bg-white rounded-lg transition-all border border-transparent hover:border-gray-200"
                            >
                                Cancel
                            </button>
                            <button
                                form="employeeForm"
                                type="submit"
                                className={`px-8 py-2.5 text-sm font-bold text-white rounded-lg shadow-md transition-all active:scale-95 ${editingUserId ? 'bg-orange-500 hover:bg-orange-600' : 'bg-blue-600 hover:bg-blue-700'}`}
                            >
                                {editingUserId ? 'Update Records' : 'Save Changes'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default People;
