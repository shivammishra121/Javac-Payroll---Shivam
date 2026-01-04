import React, { useState, useEffect, useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import Swal from 'sweetalert2';
import api from '../utils/api';
import {
    Download,
    ChevronRight,
    Calculator,
    RefreshCw,
    Save,
    History,
    Edit2,
    Trash2,
    CheckCircle2,
    BadgeAlert,
    Printer
} from 'lucide-react';
import PayslipForm from '../components/PayslipForm';
import PayslipPreview from '../components/PayslipPreview';
import { calculateSalary } from '../utils/salaryUtils';

const Payroll = () => {
    const [viewMode, setViewMode] = useState('interactive'); // 'interactive' or 'technical'
    const initialData = {
        employeeName: '',
        employeeId: '',
        designation: '',
        department: '',
        location: '',
        joiningDate: '',
        pan: '',
        bankName: '',
        accountNumber: '',
        uan: '',
        pfNumber: '',
        workdays: 30,
        lop: 0,
        earnings: {
            basic: 0,
            hra: 0,
            specialAllowance: 0,
            shiftAllowance: 0,
            variablePay: 0,
            electricityAllowance: 0
        },
        deductions: {
            pf: 0,
            pt: 0,
            insurance: 0,
            parentalInsurance: 0
        }
    };

    const [data, setData] = useState(initialData);
    const [totals, setTotals] = useState({
        totalEarnings: 0,
        totalDeductions: 0,
        netPay: 0
    });

    const [users, setUsers] = useState([]);
    const [savedPayslips, setSavedPayslips] = useState([]);
    const [editingRecordId, setEditingRecordId] = useState(null);
    const [isExporting, setIsExporting] = useState(false);
    const previewRef = useRef();

    const fetchUsers = async () => {
        try {
            const response = await api.get('/employees');
            setUsers(response.data);
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    };

    const fetchPayslips = async () => {
        try {
            const response = await api.get('/payslips');
            setSavedPayslips(response.data);
        } catch (error) {
            console.error('Error fetching payslips:', error);
        }
    };

    useEffect(() => {
        fetchUsers();
        fetchPayslips();
    }, []);

    const handleUserSelect = (e) => {
        const userId = e.target.value;
        const selectedUser = users.find(u => u.id === parseInt(userId));
        if (selectedUser) {
            setData(prev => ({
                ...prev,
                employeeName: selectedUser.name,
                employeeId: selectedUser.employeeId,
                designation: selectedUser.designation,
                department: selectedUser.department,
                location: selectedUser.location,
                joiningDate: selectedUser.joiningDate ? new Date(selectedUser.joiningDate).toISOString().split('T')[0] : '',
                pan: selectedUser.pan,
                bankName: selectedUser.bankName,
                accountNumber: selectedUser.accountNumber,
                uan: selectedUser.uan,
                pfNumber: selectedUser.pfNumber
            }));
            setEditingRecordId(null);
        }
    };

    useEffect(() => {
        setTotals(calculateSalary(data.earnings, data.deductions));
    }, [data.earnings, data.deductions]);

    const handleSavePayslip = async () => {
        const record = {
            ...data,
            totals,
            processedAt: new Date().toISOString()
        };

        try {
            if (editingRecordId) {
                await api.put(`/payslips/${editingRecordId}`, record);
                Swal.fire({
                    icon: 'success',
                    title: 'Record Updated',
                    text: 'The payslip details have been successfully modified.',
                    timer: 2000,
                    showConfirmButton: false,
                    background: '#ffffff',
                    color: '#1e293b'
                });
            } else {
                const response = await api.post('/payslips', record);
                setEditingRecordId(response.data.id);
                Swal.fire({
                    icon: 'success',
                    title: 'Payslip Generated',
                    text: 'The record has been saved to processing history.',
                    timer: 2000,
                    showConfirmButton: false,
                    background: '#ffffff',
                    color: '#1e293b'
                });
            }
            fetchPayslips();
        } catch (error) {
            Swal.fire('Error', error.response?.data?.error || 'Failed to save payslip', 'error');
        }
    };

    const loadPayslip = (payslip) => {
        const flattenedData = {
            ...payslip,
            employeeName: payslip.employee?.name || '',
            employeeId: payslip.employee?.employeeId || '',
            designation: payslip.employee?.designation || '',
            department: payslip.employee?.department || '',
            location: payslip.employee?.location || '',
            joiningDate: payslip.employee?.joiningDate ? new Date(payslip.employee.joiningDate).toISOString().split('T')[0] : '',
            pan: payslip.employee?.pan || '',
            bankName: payslip.employee?.bankName || '',
            accountNumber: payslip.employee?.accountNumber || '',
            uan: payslip.employee?.uan || '',
            pfNumber: payslip.employee?.pfNumber || '',
            earnings: {
                basic: payslip.basic || 0,
                hra: payslip.hra || 0,
                specialAllowance: payslip.specialAllowance || 0,
                shiftAllowance: payslip.shiftAllowance || 0,
                variablePay: payslip.variablePay || 0,
                electricityAllowance: payslip.electricityAllowance || 0,
            },
            deductions: {
                pf: payslip.pf || 0,
                pt: payslip.pt || 0,
                insurance: payslip.insurance || 0,
                parentalInsurance: payslip.parentalInsurance || 0,
            }
        };
        setData(flattenedData);
        setEditingRecordId(payslip.id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const deletePayslip = (id) => {
        Swal.fire({
            title: 'Delete Record?',
            text: 'This processing record will be permanently removed.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#1e293b',
            confirmButtonText: 'Yes, delete it!',
            background: '#ffffff',
            color: '#1e293b'
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await api.delete(`/payslips/${id}`);
                    fetchPayslips();
                    if (editingRecordId === id) {
                        setEditingRecordId(null);
                        setData(initialData);
                    }
                    Swal.fire({
                        title: 'Deleted',
                        text: 'The record has been removed.',
                        icon: 'success',
                        background: '#ffffff',
                        color: '#1e293b'
                    });
                } catch (error) {
                    Swal.fire('Error', 'Failed to delete record', 'error');
                }
            }
        });
    };



    const downloadPDF = async (payslipId = editingRecordId, employeeId = data.employeeId) => {
        if (!payslipId) {
            Swal.fire({
                icon: 'warning',
                title: 'No Record Selected',
                text: 'Please save the payslip or select an existing record from the history to download the PDF.',
                background: '#ffffff',
                color: '#1e293b'
            });
            return;
        }

        setIsExporting(true);
        Swal.fire({
            title: 'Generating PDF...',
            text: 'Your document is being rendered by our secure engine for maximum precision.',
            allowOutsideClick: false,
            didOpen: () => {
                Swal.showLoading();
            }
        });

        try {
            const response = await api.get(`/payslips/${payslipId}/pdf`, {
                responseType: 'blob'
            });

            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `payslip-${employeeId || 'archive'}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);

            Swal.fire({
                icon: 'success',
                title: 'Ready for Archive',
                text: 'Professional PDF has been generated successfully.',
                timer: 2000,
                showConfirmButton: false,
                background: '#ffffff',
                color: '#1e293b'
            });
        } catch (error) {
            console.error('PDF Export Error:', error);
            Swal.fire({
                icon: 'error',
                title: 'Export Failed',
                text: 'The backend engine encountered an error. Please contact technical support.',
                background: '#ffffff',
                color: '#1e293b'
            });
        } finally {
            setIsExporting(false);
        }
    };

    const resetForm = () => {
        Swal.fire({
            title: 'Clear Session?',
            text: 'All unsaved changes in the form will be lost.',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Reset Form',
            background: '#ffffff',
            color: '#1e293b'
        }).then((result) => {
            if (result.isConfirmed) {
                setData(initialData);
                setEditingRecordId(null);
            }
        });
    };

    return (
        <div className="space-y-12 animate-in fade-in duration-500">
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Left Side: Form */}
                <div className="w-full lg:w-5/12 xl:w-4/12">
                    <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
                        <div className="flex items-center space-x-2 mb-6">
                            <span className="text-sm font-bold text-blue-600">Admin</span>
                            <ChevronRight className="w-4 h-4 text-gray-400" />
                            <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Process Payroll</span>
                        </div>
                        <h2 className="text-3xl font-black text-gray-900 mb-2 leading-tight">Payroll Engine</h2>
                        <p className="text-gray-500 mb-8 font-medium">Verify details and generate secure payslips.</p>

                        <div className="space-y-2 mb-8">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] pl-1">Target Employee</label>
                            <select
                                onChange={handleUserSelect}
                                className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 outline-none font-bold text-gray-700 transition-all appearance-none cursor-pointer"
                            >
                                <option value="">Select Employee</option>
                                {users.map(user => (
                                    <option key={user.id} value={user.id}>{user.name} ({user.employeeId})</option>
                                ))}
                            </select>
                        </div>

                        <div className="grid grid-cols-1 gap-4 mb-8">
                            <button
                                onClick={handleSavePayslip}
                                className={`flex items-center justify-center px-4 py-4 rounded-2xl font-bold transition-all shadow-lg active:scale-95 ${editingRecordId ? 'bg-orange-500 text-white shadow-orange-50 hover:bg-orange-600' : 'bg-blue-600 text-white shadow-blue-50 hover:bg-blue-700'}`}
                            >
                                <Save className="w-5 h-5 mr-2" />
                                {editingRecordId ? 'Update Record' : 'Process & Save'}
                            </button>
                            {/* <button
                                onClick={downloadPDF}
                                disabled={isExporting}
                                className={`flex items-center justify-center px-4 py-4 bg-gray-900 text-white rounded-2xl font-bold shadow-lg shadow-gray-100 hover:bg-gray-800 transition-all active:scale-95 ${isExporting ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                <Download className={`w-5 h-5 mr-2 ${isExporting ? 'animate-bounce' : ''}`} />
                                {isExporting ? 'Exporting PDF...' : 'Download PDF Archive'}
                            </button> */}
                            <button
                                onClick={resetForm}
                                className="flex items-center justify-center px-4 py-3 text-xs font-black text-gray-400 uppercase tracking-widest hover:text-gray-600 transition-colors"
                            >
                                <RefreshCw className="w-3 h-3 mr-2" />
                                Reset Form
                            </button>
                        </div>

                        <PayslipForm data={data} setData={setData} />
                    </div>
                </div>

                {/* Right Side: Preview */}
                <div className="w-full lg:w-7/12 xl:w-8/12">
                    <div className="bg-white rounded-[40px] p-10 border border-gray-100 shadow-sm sticky top-28">
                        <div className="flex justify-between items-center mb-10">
                            <h3 className="text-xl font-black text-gray-800 uppercase tracking-widest flex items-center">
                                <Printer className="w-6 h-6 mr-4 text-blue-600" />
                                LIVE GENERATION PREVIEW
                            </h3>
                            <div className="flex bg-gray-50 rounded-2xl p-1.5 border border-gray-100">
                                <button
                                    onClick={() => setViewMode('interactive')}
                                    className={`px-6 py-2 text-[10px] font-black uppercase rounded-xl transition-all ${viewMode === 'interactive' ? 'bg-white text-blue-600 shadow-sm border border-gray-100' : 'text-gray-400'}`}
                                >
                                    Interactive View
                                </button>
                            </div>
                        </div>

                        <div className={`overflow-x-auto pb-8 flex justify-center custom-scrollbar transition-opacity duration-300 ${viewMode === 'technical' ? 'opacity-50 grayscale' : 'opacity-100'}`}>
                            <PayslipPreview ref={previewRef} data={data} totals={totals} />
                        </div>
                    </div>
                </div>
            </div>

            {/* History Section */}
            <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-10 border-b border-gray-50 flex items-center justify-between bg-gray-50/30">
                    <div className="flex items-center space-x-4">
                        <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl">
                            <History className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-black text-gray-900">Processing History</h3>
                            <p className="text-gray-500 font-medium">Review and manage previously generated payslips.</p>
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50">
                                <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Generated Date</th>
                                <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Employee</th>
                                <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Net Pay</th>
                                <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] text-right">Operations</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {savedPayslips.map((payslip) => (
                                <tr key={payslip.id} className="hover:bg-gray-50/50 transition-colors group">
                                    <td className="px-10 py-6">
                                        <p className="text-sm font-bold text-gray-800">
                                            {(() => {
                                                const d = new Date(payslip.processedAt);
                                                return `${String(d.getDate()).padStart(2, '0')}-${String(d.getMonth() + 1).padStart(2, '0')}-${d.getFullYear()}`;
                                            })()} at {new Date(payslip.processedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                    </td>
                                    <td className="px-10 py-6">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-10 h-10 bg-gray-100 text-gray-800 rounded-full flex items-center justify-center font-bold text-xs uppercase">
                                                {(payslip.employee?.name || '??').split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-gray-800">{payslip.employee?.name || 'N/A'}</p>
                                                <p className="text-[11px] text-gray-400 font-bold uppercase tracking-tighter">{payslip.employee?.employeeId || 'N/A'}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-10 py-6">
                                        <div className="flex items-center space-x-2">
                                            <span className="text-lg font-black text-gray-900">₹{(parseFloat(payslip.netPay) || 0).toLocaleString('en-IN')}</span>
                                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                        </div>
                                    </td>
                                    <td className="px-10 py-6 text-right">
                                        <div className="flex items-center justify-end space-x-3">
                                            <button
                                                onClick={() => loadPayslip(payslip)}
                                                className="flex items-center px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-xs font-black uppercase tracking-wider hover:bg-blue-600 hover:text-white transition-all border border-blue-100"
                                            >
                                                <Edit2 className="w-3 h-3 mr-2" />
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => downloadPDF(payslip.id, payslip.employee?.employeeId)}
                                                className="flex items-center px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-xs font-black uppercase tracking-wider hover:bg-emerald-600 hover:text-white transition-all border border-emerald-100"
                                            >
                                                <Download className="w-3 h-3 mr-2" />
                                                Download
                                            </button>
                                            <button
                                                onClick={() => deletePayslip(payslip.id)}
                                                className="p-2 text-gray-300 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {savedPayslips.length === 0 && (
                        <div className="p-20 text-center">
                            <div className="w-16 h-16 bg-gray-50 text-gray-300 rounded-full flex items-center justify-center mx-auto mb-6">
                                <BadgeAlert className="w-8 h-8" />
                            </div>
                            <p className="text-gray-400 font-black uppercase tracking-widest text-xs">No payroll history found in archives</p>
                        </div>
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
      @media print {
        @page {
          size: A4;
          margin: 0;
        }
        /* Hide everything */
        body * {
          display: none !important;
        }
        /* Show only the payslip and its necessary ancestors */
        html, body, #root, #root > div, .flex-1, main, .animate-in, .flex-col, .lg\\:w-7\\/12, .sticky, #payslip-preview, #payslip-preview * {
          display: block !important;
          visibility: visible !important;
          margin: 0 !important;
          padding: 0 !important;
          width: auto !important;
          height: auto !important;
          position: static !important;
          float: none !important;
          box-shadow: none !important;
          border: none !important;
        }
        /* Further refine ancestors to remove layout shifts */
        #root, .flex-1, main, .animate-in {
          background: white !important;
        }
        #payslip-preview {
          width: 210mm !important;
          padding: 10mm !important;
          margin: 0 auto !important;
          background: white !important;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
      }
    `}</style>
        </div>
    );
};

export default Payroll;
