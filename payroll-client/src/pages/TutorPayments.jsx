import React, { useState, useEffect, useRef } from 'react';
import Swal from 'sweetalert2';
import api from '../utils/api';
import {
    Save,
    Download,
    History,
    Trash2,
    RefreshCw,
    Calculator,
    ChevronRight,
    Search,
    Printer,
    Edit2
} from 'lucide-react';
import TutorReceiptPreview from '../components/TutorReceiptPreview';

const TutorPayments = () => {
    const [tutors, setTutors] = useState([]);
    const [payments, setPayments] = useState([]);
    const [isExporting, setIsExporting] = useState(false);
    const previewRef = useRef();

    const initialState = {
        tutorId: '',
        tutorName: '',
        tutorIdCode: '',
        totalHours: '',
        hourlyRate: '',
        grossPay: 0,
        netPay: 0,
        paymentMode: 'Bank Transfer',
        description: 'Professional Tutoring Services',
        remarks: ''
    };

    const [data, setData] = useState(initialState);

    const fetchTutors = async () => {
        try {
            const response = await api.get('/tutors');
            setTutors(response.data);
        } catch (error) {
            console.error('Error fetching tutors:', error);
        }
    };

    const fetchPayments = async () => {
        try {
            const response = await api.get('/tutor-payments');
            setPayments(response.data);
        } catch (error) {
            console.error('Error fetching payments:', error);
        }
    };

    useEffect(() => {
        fetchTutors();
        fetchPayments();
    }, []);

    useEffect(() => {
        const hours = parseFloat(data.totalHours) || 0;
        const rate = parseFloat(data.hourlyRate) || 0;
        const total = hours * rate;
        setData(prev => ({ ...prev, grossPay: total, netPay: total }));
    }, [data.totalHours, data.hourlyRate]);

    const handleTutorSelect = (e) => {
        const id = e.target.value;
        const selectedTutor = tutors.find(t => t.id === parseInt(id));
        if (selectedTutor) {
            setData(prev => ({
                ...prev,
                tutorId: id,
                tutorName: selectedTutor.name,
                tutorIdCode: selectedTutor.tutorId
            }));
        } else {
            setData(prev => ({ ...prev, tutorId: '', tutorName: '', tutorIdCode: '' }));
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        if (!data.tutorId) {
            Swal.fire('Error', 'Please select a tutor first', 'error');
            return;
        }

        try {
            await api.post('/tutor-payments', data);
            Swal.fire({
                icon: 'success',
                title: 'Payment Recorded',
                text: 'The tutor payment slip has been saved.',
                timer: 2000,
                showConfirmButton: false
            });
            fetchPayments();
            setData(initialState);
        } catch (error) {
            Swal.fire('Error', error.response?.data?.error || 'Failed to save', 'error');
        }
    };

    const deletePayment = (id) => {
        Swal.fire({
            title: 'Delete Record?',
            text: "This record will be permanently removed.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',
            confirmButtonText: 'Delete Record'
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await api.delete(`/tutor-payments/${id}`);
                    fetchPayments();
                    Swal.fire('Deleted!', 'Record removed.', 'success');
                } catch (error) {
                    Swal.fire('Error', 'Failed to delete', 'error');
                }
            }
        });
    };

    const downloadPDF = async (id, tutorId) => {
        setIsExporting(true);
        Swal.fire({
            title: 'Generating PDF...',
            didOpen: () => Swal.showLoading()
        });

        try {
            const response = await api.get(`/tutor-payments/${id}/pdf`, { responseType: 'blob' });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `tutor-slip-${tutorId}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
            Swal.close();
        } catch (error) {
            Swal.fire('Error', 'Failed to generate PDF', 'error');
        } finally {
            setIsExporting(false);
        }
    };

    const loadPaymentForPreview = (p) => {
        setData({
            tutorId: p.tutorId,
            tutorName: p.tutor?.name || '',
            tutorIdCode: p.tutor?.tutorId || '',
            totalHours: p.totalHours,
            hourlyRate: p.hourlyRate,
            grossPay: p.grossPay,
            netPay: p.netPay,
            paymentMode: p.paymentMode,
            description: p.description || 'Professional Tutoring Services',
            remarks: p.remarks
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="space-y-12 animate-in fade-in duration-500">
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Left side: Generator Form */}
                <div className="w-full lg:w-5/12">
                    <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
                        <div className="flex items-center space-x-2 mb-6">
                            <span className="text-sm font-bold text-blue-600">Admin</span>
                            <ChevronRight className="w-4 h-4 text-gray-400" />
                            <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Tutor Slips</span>
                        </div>
                        <h2 className="text-3xl font-black text-gray-900 mb-8 leading-tight">Tutor Payment Engine</h2>

                        <form onSubmit={handleSave} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Select Tutor</label>
                                <select
                                    required
                                    value={data.tutorId}
                                    onChange={handleTutorSelect}
                                    className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 outline-none font-bold text-gray-700 appearance-none cursor-pointer"
                                >
                                    <option value="">Choose a Tutor</option>
                                    {tutors.map(t => (
                                        <option key={t.id} value={t.id}>{t.name} ({t.tutorId})</option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Service Description</label>
                                <input
                                    required
                                    type="text"
                                    placeholder="e.g. Professional Tutoring Services"
                                    value={data.description}
                                    onChange={(e) => setData({ ...data, description: e.target.value })}
                                    className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 outline-none font-bold text-gray-700"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Hours</label>
                                    <input
                                        required
                                        type="number"
                                        step="0.5"
                                        placeholder="0.0"
                                        value={data.totalHours}
                                        onChange={(e) => setData({ ...data, totalHours: e.target.value })}
                                        className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 outline-none font-bold text-gray-700"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Hourly Rate (₹)</label>
                                    <input
                                        required
                                        type="number"
                                        placeholder="0"
                                        value={data.hourlyRate}
                                        onChange={(e) => setData({ ...data, hourlyRate: e.target.value })}
                                        className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 outline-none font-bold text-gray-700"
                                    />
                                </div>
                            </div>

                            <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100/50">
                                <div className="flex justify-between items-center">
                                    <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">Net Payable Amount</span>
                                    <span className="text-2xl font-black text-blue-900">₹{data.netPay.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Remarks</label>
                                <textarea
                                    rows="2"
                                    value={data.remarks}
                                    onChange={(e) => setData({ ...data, remarks: e.target.value })}
                                    className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 outline-none font-bold text-gray-700 resize-none"
                                    placeholder="Optional notes..."
                                ></textarea>
                            </div>

                            <button type="submit" className="w-full flex items-center justify-center px-4 py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-50 hover:bg-blue-700 transition-all active:scale-95">
                                <Save className="w-5 h-5 mr-3" />
                                Save & Process
                            </button>
                        </form>
                    </div>
                </div>

                {/* Right side: Preview */}
                <div className="w-full lg:w-7/12">
                    <div className="bg-white rounded-[40px] p-10 border border-gray-100 shadow-sm sticky top-28 bg-gray-50/50">
                        <div className="flex justify-between items-center mb-10">
                            <h3 className="text-xl font-black text-gray-800 uppercase tracking-widest flex items-center">
                                <Printer className="w-6 h-6 mr-4 text-blue-600" />
                                LIVE RECEIPT PREVIEW
                            </h3>
                        </div>

                        <div className="overflow-x-auto pb-8 flex justify-center custom-scrollbar">
                            <TutorReceiptPreview ref={previewRef} data={data} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Section: Summary Dashboard */}
            <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden h-fit">
                <div className="p-10 border-b border-gray-50 flex items-center justify-between bg-gray-50/20">
                    <div className="flex items-center space-x-4">
                        <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl"><History className="w-6 h-6" /></div>
                        <div>
                            <h3 className="text-2xl font-black text-gray-900">Payment History</h3>
                            <p className="text-gray-500 font-medium">Review and download tutor payment records.</p>
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50">
                                <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Date</th>
                                <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Tutor</th>
                                <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Hrs / Rate</th>
                                <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {payments.map(p => (
                                <tr key={p.id} className="hover:bg-gray-50/30 transition-colors">
                                    <td className="px-10 py-6 text-sm font-bold text-gray-500">
                                        {new Date(p.processedAt).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                                    </td>
                                    <td className="px-10 py-6">
                                        <p className="text-sm font-bold text-gray-800">{p.tutor?.name || 'N/A'}</p>
                                        <p className="text-[11px] text-gray-400 font-bold">{p.tutor?.tutorId || 'N/A'}</p>
                                    </td>
                                    <td className="px-10 py-6">
                                        <p className="text-sm font-black text-gray-900">₹{p.netPay.toLocaleString()}</p>
                                        <p className="text-[10px] font-bold text-gray-400">{p.totalHours}h @ ₹{p.hourlyRate}/h</p>
                                    </td>
                                    <td className="px-10 py-6 text-right">
                                        <div className="flex justify-end space-x-2">
                                            <button onClick={() => loadPaymentForPreview(p)} className="p-2 text-indigo-600 bg-indigo-50 hover:bg-indigo-600 hover:text-white rounded-xl transition-all"><Edit2 className="w-4 h-4" /></button>
                                            <button onClick={() => downloadPDF(p.id, p.tutor?.tutorId)} className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-600 hover:text-white rounded-xl transition-all"><Download className="w-4 h-4" /></button>
                                            <button onClick={() => deletePayment(p.id)} className="p-2 text-red-600 bg-red-50 hover:bg-red-600 hover:text-white rounded-xl transition-all"><Trash2 className="w-4 h-4" /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {payments.length === 0 && (
                        <div className="p-20 text-center text-gray-300 font-black uppercase tracking-widest text-xs">No records found</div>
                    )}
                </div>
            </div>

            <style>{`
                .custom-scrollbar::-webkit-scrollbar {
                    height: 8px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #e2e8f0;
                    border-radius: 10px;
                }
            `}</style>
        </div>
    );
};

export default TutorPayments;
