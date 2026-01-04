import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import api from '../utils/api';
import {
    UserPlus,
    Search,
    MoreHorizontal,
    Mail,
    Trash2,
    Edit2,
    MapPin,
    GraduationCap,
    X
} from 'lucide-react';

const Tutors = () => {
    const [tutors, setTutors] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTutorId, setEditingTutorId] = useState(null);
    const [newTutor, setNewTutor] = useState({
        name: '',
        email: '',
        tutorId: '',
        designation: '',
        department: '',
        location: '',
        joiningDate: '',
        bankName: '',
        accountNumber: '',
        pan: ''
    });

    const resetForm = () => {
        setNewTutor({
            name: '',
            email: '',
            tutorId: '',
            designation: '',
            department: '',
            location: '',
            joiningDate: '',
            bankName: '',
            accountNumber: '',
            pan: ''
        });
        setEditingTutorId(null);
    };

    const fetchTutors = async () => {
        try {
            const response = await api.get('/tutors');
            setTutors(response.data);
        } catch (error) {
            console.error('Error fetching tutors:', error);
        }
    };

    useEffect(() => {
        fetchTutors();
    }, []);

    const handleAddTutor = async (e) => {
        e.preventDefault();

        // Sanitize data: only send editable fields
        const payload = {
            name: newTutor.name,
            email: newTutor.email,
            tutorId: newTutor.tutorId,
            designation: newTutor.designation,
            department: newTutor.department,
            location: newTutor.location,
            joiningDate: newTutor.joiningDate,
            bankName: newTutor.bankName,
            accountNumber: newTutor.accountNumber,
            pan: newTutor.pan
        };

        try {
            if (editingTutorId) {
                await api.put(`/tutors/${editingTutorId}`, payload);
                Swal.fire({
                    icon: 'success',
                    title: 'Successfully Updated',
                    text: 'Tutor record has been saved.',
                    timer: 2000,
                    showConfirmButton: false,
                });
            } else {
                await api.post('/tutors', payload);
                Swal.fire({
                    icon: 'success',
                    title: 'Tutor Added',
                    text: 'New profile created successfully.',
                    timer: 2000,
                    showConfirmButton: false,
                });
            }
            fetchTutors();
            setIsModalOpen(false);
            resetForm();
        } catch (error) {
            console.error('Save error:', error);
            Swal.fire('Error', error.response?.data?.error || 'Operation failed', 'error');
        }
    };

    const handleEditClick = (tutor) => {
        const formattedDate = tutor.joiningDate ? new Date(tutor.joiningDate).toISOString().split('T')[0] : '';
        setNewTutor({ ...tutor, joiningDate: formattedDate });
        setEditingTutorId(tutor.id);
        setIsModalOpen(true);
    };

    const deleteTutor = (id) => {
        Swal.fire({
            title: 'Delete Tutor?',
            text: "This action cannot be undone.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#1e293b',
            cancelButtonColor: '#ef4444',
            confirmButtonText: 'Confirm Delete',
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await api.delete(`/tutors/${id}`);
                    fetchTutors();
                    Swal.fire({
                        title: 'Removed!',
                        text: 'Tutor data has been deleted.',
                        icon: 'success',
                        timer: 1500,
                        showConfirmButton: false
                    });
                } catch (error) {
                    Swal.fire('Error', 'Failed to delete tutor', 'error');
                }
            }
        });
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 mb-2">Tutor Management</h1>
                    <p className="text-gray-500 font-medium">Manage and track your expert tutor personnel.</p>
                </div>
                <button
                    onClick={() => { resetForm(); setIsModalOpen(true); }}
                    className="flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-md hover:bg-blue-700 transition-all active:scale-95"
                >
                    <UserPlus className="w-5 h-5 mr-2" />
                    Add Tutor
                </button>
            </div>

            {/* Content Table */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-white">
                    <div className="relative w-full max-w-sm">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by name, ID..."
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-xl text-sm focus:ring-1 focus:ring-blue-100 outline-none transition-all placeholder:text-gray-300"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto min-h-[400px]">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50">
                                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Tutor Profile</th>
                                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Tutor ID</th>
                                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Designation</th>
                                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Department</th>
                                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Joining Date</th>
                                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {tutors.map((tutor) => (
                                <tr key={tutor.id} className="hover:bg-gray-50/30 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-9 h-9 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm">
                                                {tutor.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-gray-800 leading-none mb-1">{tutor.name}</p>
                                                <p className="text-[11px] text-gray-400 font-medium">{tutor.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-bold text-gray-800">{tutor.tutorId}</td>
                                    <td className="px-6 py-4 text-sm text-gray-600 uppercase font-bold">{tutor.designation || 'N/A'}</td>
                                    <td className="px-6 py-4 text-sm text-gray-600 uppercase font-bold">{tutor.department || 'N/A'}</td>
                                    <td className="px-6 py-4 text-[13px] font-bold text-gray-600">
                                        {tutor.joiningDate ? (() => {
                                            const d = new Date(tutor.joiningDate);
                                            return `${String(d.getDate()).padStart(2, '0')}-${String(d.getMonth() + 1).padStart(2, '0')}-${d.getFullYear()}`;
                                        })() : 'N/A'}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end space-x-1">
                                            <button
                                                onClick={() => handleEditClick(tutor)}
                                                className="p-2 text-blue-600 bg-white hover:bg-blue-50 rounded-lg transition-all shadow-sm border border-gray-100"
                                            >
                                                <Edit2 className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => deleteTutor(tutor.id)}
                                                className="p-2 text-red-600 bg-white hover:bg-red-50 rounded-lg transition-all shadow-sm border border-gray-100"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {isModalOpen && (
                <div
                    className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/30 backdrop-blur-[2px]"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) setIsModalOpen(false);
                    }}
                >
                    <div className="bg-white rounded-xl w-full max-w-4xl relative shadow-2xl animate-in zoom-in duration-300 flex flex-col max-h-[90vh]">
                        <div className="px-8 py-4 border-b border-gray-100 flex items-center justify-between bg-white rounded-t-xl sticky top-0 z-10">
                            <h2 className="text-lg font-bold text-gray-800">
                                {editingTutorId ? 'Edit Tutor Details' : 'Add New Tutor Profile'}
                            </h2>
                            <button onClick={() => setIsModalOpen(false)} className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-full transition-all">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-8 overflow-y-auto flex-1 custom-scrollbar">
                            <form onSubmit={handleAddTutor} id="tutorForm" className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-gray-500">Full Name</label>
                                        <input required type="text" value={newTutor.name} onChange={(e) => setNewTutor({ ...newTutor, name: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-400 outline-none text-sm font-medium transition-all" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-gray-500">Email Address</label>
                                        <input required type="email" value={newTutor.email} onChange={(e) => setNewTutor({ ...newTutor, email: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-400 outline-none text-sm font-medium transition-all" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-gray-500">Tutor ID</label>
                                        <input required type="text" value={newTutor.tutorId} onChange={(e) => setNewTutor({ ...newTutor, tutorId: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-400 outline-none text-sm font-medium transition-all" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-gray-500">Designation</label>
                                        <input required type="text" value={newTutor.designation} onChange={(e) => setNewTutor({ ...newTutor, designation: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-400 outline-none text-sm font-medium transition-all" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-gray-500">Department</label>
                                        <input type="text" value={newTutor.department} onChange={(e) => setNewTutor({ ...newTutor, department: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-400 outline-none text-sm font-medium transition-all" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-gray-500">Joining Date</label>
                                        <input required type="date" value={newTutor.joiningDate} onChange={(e) => setNewTutor({ ...newTutor, joiningDate: e.target.value })} className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-400 outline-none text-sm font-medium transition-all" />
                                    </div>
                                </div>
                            </form>
                        </div>

                        <div className="px-8 py-5 border-t border-gray-100 bg-gray-50 flex items-center justify-end space-x-3 rounded-b-xl sticky bottom-0 z-10">
                            <button onClick={() => setIsModalOpen(false)} className="px-6 py-2.5 text-sm font-bold text-gray-500 hover:text-gray-700 hover:bg-white rounded-lg transition-all">Cancel</button>
                            <button form="tutorForm" type="submit" className="px-8 py-2.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md transition-all active:scale-95">Save Changes</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Tutors;
