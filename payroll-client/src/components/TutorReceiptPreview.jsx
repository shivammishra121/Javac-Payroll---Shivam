import React from 'react';
import javacLogo from '../assets/javac.jpg';

const TutorReceiptPreview = React.forwardRef(({ data, invoiceNo, invoiceDate }, ref) => {
    const formatCurrency = (val) =>
        new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 2
        }).format(val || 0);

    return (
        <div
            ref={ref}
            id="tutor-receipt-preview"
            className="bg-white p-10 w-[210mm] min-h-[297mm] text-[#111827] shadow-sm font-sans mx-auto border border-gray-100"
            style={{ boxSizing: 'border-box' }}
        >
            {/* Header Section */}
            <div className="flex justify-between items-start border-b-2 border-orange-500 pb-6 mb-8">
                <div className="flex items-center gap-4">
                    <img src={javacLogo} alt="JAVAC Logo" className="w-16 h-16 object-contain" />
                    <div>
                        <h1 className="text-2xl font-bold text-[#0a214d]">JAVAC TUTORIAL</h1>
                        <p className="text-sm text-gray-600 font-medium">Empowering Students Through Quality Education.</p>
                        <p className="text-sm text-gray-600">Mumbai, Maharashtra, India</p>
                        <p className="text-sm text-gray-600">Ph: +91 98765 43210 | info@javactutorial.com</p>
                    </div>
                </div>
                <div className="text-right">
                    <h2 className="text-4xl font-black text-gray-100 uppercase tracking-tighter">RECEIPT</h2>
                    <p className="font-bold text-gray-700 mt-2">Date: {invoiceDate || new Date().toLocaleDateString('en-GB')}</p>
                    <p className="text-sm font-bold text-gray-500">Receipt #: {invoiceNo || 'DRAFT'}</p>
                </div>
            </div>

            {/* Tutor Information */}
            <div className="grid grid-cols-2 gap-8 mb-8 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <div className="space-y-3">
                    <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Tutor Name</p>
                        <p className="text-lg font-bold text-gray-900">{data.tutorName || '---'}</p>
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Tutor ID</p>
                        <p className="text-md font-bold text-gray-700">{data.tutorIdCode || '---'}</p>
                    </div>
                </div>
                <div className="space-y-3 text-right">
                    <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Payment Mode</p>
                        <p className="text-md font-bold text-gray-700">{data.paymentMode || 'Bank Transfer'}</p>
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Period</p>
                        <p className="text-md font-bold text-gray-700">{new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}</p>
                    </div>
                </div>
            </div>

            {/* Payment Details Table */}
            <div className="mb-8">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="bg-[#0a214d] text-white">
                            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-widest rounded-tl-xl">Description</th>
                            <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-widest">Quantity/Hours</th>
                            <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-widest">Rate</th>
                            <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-widest rounded-tr-xl">Total Amount</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        <tr>
                            <td className="px-6 py-6 text-sm font-bold text-gray-800">{data.description || 'Professional Tutoring Services'}</td>
                            <td className="px-6 py-6 text-center text-sm font-bold text-gray-700">{data.totalHours || '0'} Hrs</td>
                            <td className="px-6 py-6 text-center text-sm font-bold text-gray-700">₹{data.hourlyRate || '0'}/hr</td>
                            <td className="px-6 py-6 text-right text-sm font-black text-gray-900">{formatCurrency(data.grossPay)}</td>
                        </tr>
                    </tbody>
                    <tfoot>
                        <tr className="bg-gray-900 text-white">
                            <td colSpan="3" className="px-6 py-6 text-right text-sm font-bold uppercase tracking-widest rounded-bl-xl">Total Payable Amount</td>
                            <td className="px-6 py-6 text-right text-xl font-black rounded-br-xl">{formatCurrency(data.netPay)}</td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            {/* Remarks Section */}
            {data.remarks && (
                <div className="mb-12 p-6 bg-orange-50 rounded-2xl border border-orange-100">
                    <p className="text-[10px] font-black text-orange-600 uppercase tracking-widest mb-2">Notes / Remarks</p>
                    <p className="text-sm font-medium text-gray-700 leading-relaxed italic">"{data.remarks}"</p>
                </div>
            )}

            {/* Footer / Signature Area */}
            <div className="mt-auto pt-12">
                <div className="text-center">
                    <p className="text-xs text-gray-400 font-medium italic mb-10">This is a system generated document and does not require a physical signature.</p>
                </div>
            </div>

            <div className="mt-12 text-center text-[10px] font-black text-gray-300 uppercase tracking-[0.5em] border-t border-gray-50 pt-8">
                Empowering Students • JAVAC Tutorial
            </div>
        </div>
    );
});

TutorReceiptPreview.displayName = 'TutorReceiptPreview';

export default TutorReceiptPreview;
