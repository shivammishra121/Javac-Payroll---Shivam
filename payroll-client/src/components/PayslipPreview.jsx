import React from 'react';
import { formatDate, numberToWords } from '../utils/salaryUtils';

const PayslipPreview = React.forwardRef(({ data, totals }, ref) => {
    const earningLabels = {
        basic: 'Basic',
        hra: 'HRA',
        specialAllowance: 'Special Allowance',
        shiftAllowance: 'Shift Allowance',
        variablePay: 'Variable Pay',
        electricityAllowance: 'Electricity Allowance'
    };

    const deductionLabels = {
        pf: 'Provident Fund (PF)',
        pt: 'Professional Tax (PT)',
        insurance: 'Health Insurance',
        parentalInsurance: 'Parental Insurance'
    };

    return (
        <div className="bg-white p-2 sm:p-4 rounded-2xl shadow-2xl border border-[#f1f5f9] min-h-[1000px] flex flex-col items-center">
            <div
                ref={ref}
                id="payslip-preview"
                className="bg-white p-10 w-[210mm] min-h-[297mm] text-[#111827] shadow-sm font-serif"
                style={{ boxSizing: 'border-box', backgroundColor: '#ffffff' }}
            >
                {/* Header Section */}
                <div className="text-center mb-8 border-b-4 border-[#111827] pb-6 uppercase">
                    <h1 className="text-4xl font-black tracking-tight mb-2 text-[#111827] leading-tight">JAVAC TUTORIAL</h1>
                    <p className="text-[13px] font-bold text-[#374151] tracking-[0.2em] mb-6">Mumbai, Maharashtra, India</p>

                    <div className="flex justify-center w-full mb-2">
                        <div className="bg-[#111827] text-white py-2 px-10 inline-block font-black rounded-sm text-[12px] tracking-[0.3em]">
                            PAYSLIP FOR {new Date().toLocaleString('default', { month: 'long', year: 'numeric' }).toUpperCase()}
                        </div>
                    </div>
                </div>

                {/* Employee Information Section - Fixed Width Grids */}
                <div className="grid grid-cols-2 gap-x-12 mb-8 text-[12px]">
                    <div className="space-y-3.5 border-r border-[#e5e7eb] pr-8">
                        <div className="grid grid-cols-[130px_1fr] items-center">
                            <span className="font-bold uppercase text-[#4b5563] text-[9px] tracking-wider">Employee Name</span>
                            <span className="font-black text-[#111827]">{data.employeeName}</span>
                        </div>
                        <div className="grid grid-cols-[130px_1fr] items-center">
                            <span className="font-bold uppercase text-[#4b5563] text-[9px] tracking-wider">Employee ID</span>
                            <span className="font-black text-[#111827]">{data.employeeId}</span>
                        </div>
                        <div className="grid grid-cols-[130px_1fr] items-center">
                            <span className="font-bold uppercase text-[#4b5563] text-[9px] tracking-wider">Designation</span>
                            <span className="font-bold text-[#111827]">{data.designation}</span>
                        </div>
                        <div className="grid grid-cols-[130px_1fr] items-center">
                            <span className="font-bold uppercase text-[#4b5563] text-[9px] tracking-wider">Department</span>
                            <span className="font-bold text-[#111827]">{data.department}</span>
                        </div>
                        <div className="grid grid-cols-[130px_1fr] items-center">
                            <span className="font-bold uppercase text-[#4b5563] text-[9px] tracking-wider">Location</span>
                            <span className="font-bold text-[#111827]">{data.location}</span>
                        </div>
                        <div className="grid grid-cols-[130px_1fr] items-center">
                            <span className="font-bold uppercase text-[#4b5563] text-[9px] tracking-wider">Joining Date</span>
                            <span className="font-bold text-[#111827]">{formatDate(data.joiningDate)}</span>
                        </div>
                        <div className="grid grid-cols-[130px_1fr] items-center border-t border-[#f3f4f6] pt-3.5 mt-1">
                            <span className="font-black uppercase text-[#dc2626] text-[10px] tracking-widest">LOP Days</span>
                            <span className="font-black text-[#dc2626] text-right pr-4">{data.lop}</span>
                        </div>
                    </div>

                    <div className="space-y-3.5 pl-4">
                        <div className="grid grid-cols-[110px_1fr] items-center">
                            <span className="font-bold uppercase text-[#4b5563] text-[9px] tracking-wider">PAN Number</span>
                            <span className="font-black text-[#111827]">{data.pan}</span>
                        </div>
                        <div className="grid grid-cols-[110px_1fr] items-center">
                            <span className="font-bold uppercase text-[#4b5563] text-[9px] tracking-wider">UAN</span>
                            <span className="font-black text-[#111827]">{data.uan}</span>
                        </div>
                        <div className="grid grid-cols-[110px_1fr] items-center">
                            <span className="font-bold uppercase text-[#4b5563] text-[9px] tracking-wider">PF Number</span>
                            <span className="font-black text-[#111827]">{data.pfNumber}</span>
                        </div>
                        <div className="grid grid-cols-[110px_1fr] items-center">
                            <span className="font-bold uppercase text-[#4b5563] text-[9px] tracking-wider">Bank Name</span>
                            <span className="font-black text-[#111827]">{data.bankName}</span>
                        </div>
                        <div className="grid grid-cols-[110px_1fr] items-center">
                            <span className="font-bold uppercase text-[#4b5563] text-[9px] tracking-wider">Account No</span>
                            <span className="font-black text-[#111827]">{data.accountNumber}</span>
                        </div>
                        <div className="grid grid-cols-[110px_1fr] items-center border-t border-[#f3f4f6] pt-3.5 mt-1">
                            <span className="font-black uppercase text-[#16a34a] text-[10px] tracking-widest">Work Days</span>
                            <span className="font-black text-[#16a34a] text-right pr-4">{data.workdays}</span>
                        </div>
                    </div>
                </div>

                {/* Financial Sections - Rigid Column Table Structure */}
                <div className="grid grid-cols-2 gap-0 border-4 border-[#111827] mb-8 divide-x-4 divide-[#111827]">
                    {/* Earnings Column */}
                    <div className="flex flex-col">
                        <div className="bg-[#f3f4f6] border-b-4 border-[#111827] px-6 py-3 font-black uppercase text-center text-xs tracking-[0.3em] text-[#111827]">Earnings</div>
                        <div className="flex-1 p-6 space-y-4">
                            {Object.entries(data.earnings).map(([key, value]) => (
                                <div key={key} className="grid grid-cols-[1fr_120px] text-[13px] leading-tight items-center">
                                    <span className="font-bold text-[#374151] pr-4">{earningLabels[key]}</span>
                                    <span className="font-black text-[#111827] text-right whitespace-nowrap">₹{parseFloat(value || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                                </div>
                            ))}
                        </div>
                        <div className="bg-[#f9fafb] border-t-4 border-[#111827] px-6 py-3 grid grid-cols-[1fr_120px] font-black text-[13px] text-[#111827]">
                            <span className="tracking-tight uppercase">Total Earnings</span>
                            <span className="text-right whitespace-nowrap pl-4">₹{totals.totalEarnings.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                        </div>
                    </div>

                    {/* Deductions Column */}
                    <div className="flex flex-col">
                        <div className="bg-[#f3f4f6] border-b-4 border-[#111827] px-6 py-3 font-black uppercase text-center text-xs tracking-[0.3em] text-[#111827]">Deductions</div>
                        <div className="flex-1 p-6 space-y-4">
                            {Object.entries(data.deductions).map(([key, value]) => (
                                <div key={key} className="grid grid-cols-[1fr_120px] text-[13px] leading-tight items-center">
                                    <span className="font-bold text-[#374151] pr-4">{deductionLabels[key]}</span>
                                    <span className="font-black text-[#111827] text-right whitespace-nowrap">₹{parseFloat(value || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                                </div>
                            ))}
                        </div>
                        <div className="bg-[#f9fafb] border-t-4 border-[#111827] px-6 py-3 grid grid-cols-[1fr_120px] font-black text-[13px] text-[#111827]">
                            <span className="tracking-tight uppercase">Total Deductions</span>
                            <span className="text-right whitespace-nowrap pl-4">₹{totals.totalDeductions.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                        </div>
                    </div>
                </div>

                {/* Net Pay Final Summary */}
                <div
                    className="bg-[#111827] text-white p-8 rounded-sm mb-8 flex justify-between items-center"
                    style={{ backgroundColor: '#111827', color: '#ffffff' }}
                >
                    <div className="space-y-3">
                        <div className="text-[11px] uppercase tracking-[0.5em] font-black text-[#9ca3af]">Net Pay In Words</div>
                        <div className="text-sm italic font-bold text-[#e5e7eb] leading-relaxed max-w-[480px]">
                            {numberToWords(totals.netPay)}
                        </div>
                    </div>
                    <div className="text-right pl-8">
                        <div className="text-[32px] font-black tracking-tighter text-white whitespace-nowrap leading-none mb-2">₹{totals.netPay.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
                        <div className="text-[10px] uppercase font-black tracking-[0.3em] text-[#9ca3af]">Net Take Home</div>
                    </div>
                </div>

                <div className="mt-auto"></div>
            </div>
        </div>
    );
});

PayslipPreview.displayName = 'PayslipPreview';

export default PayslipPreview;
