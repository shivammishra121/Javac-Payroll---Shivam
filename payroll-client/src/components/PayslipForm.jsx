import React from 'react';

const PayslipForm = ({ data, setData }) => {
    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name.includes('.')) {
            const [section, field] = name.split('.');
            setData(prev => ({
                ...prev,
                [section]: {
                    ...prev[section],
                    [field]: value
                }
            }));
        } else {
            setData(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    const inputClass = "w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all duration-200 outline-none";
    const labelClass = "block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5";
    const sectionHeaderClass = "text-sm font-bold text-blue-700 uppercase tracking-widest border-b border-blue-100 pb-2 mb-4 mt-6 first:mt-0";

    return (
        <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 space-y-6">
            <div>
                <h3 className={sectionHeaderClass}>Employee Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className={labelClass}>Employee Name</label>
                        <input type="text" name="employeeName" value={data.employeeName} onChange={handleChange} className={inputClass} placeholder="John Doe" />
                    </div>
                    <div>
                        <label className={labelClass}>Employee ID</label>
                        <input type="text" name="employeeId" value={data.employeeId} onChange={handleChange} className={inputClass} placeholder="EMP123" />
                    </div>
                    <div>
                        <label className={labelClass}>Designation</label>
                        <input type="text" name="designation" value={data.designation} onChange={handleChange} className={inputClass} placeholder="Software Engineer" />
                    </div>
                    <div>
                        <label className={labelClass}>Department</label>
                        <input type="text" name="department" value={data.department} onChange={handleChange} className={inputClass} placeholder="Engineering" />
                    </div>
                    <div>
                        <label className={labelClass}>Location</label>
                        <input type="text" name="location" value={data.location} onChange={handleChange} className={inputClass} placeholder="Bangalore" />
                    </div>
                    <div>
                        <label className={labelClass}>Date of Joining</label>
                        <input type="date" name="joiningDate" value={data.joiningDate} onChange={handleChange} className={inputClass} />
                    </div>
                    <div>
                        <label className={labelClass}>PAN Number</label>
                        <input type="text" name="pan" value={data.pan} onChange={handleChange} className={inputClass} placeholder="ABCDE1234F" />
                    </div>
                    <div>
                        <label className={labelClass}>Bank Name</label>
                        <input type="text" name="bankName" value={data.bankName} onChange={handleChange} className={inputClass} placeholder="HDFC Bank" />
                    </div>
                    <div>
                        <label className={labelClass}>Account Number</label>
                        <input type="text" name="accountNumber" value={data.accountNumber} onChange={handleChange} className={inputClass} placeholder="XXXX1234" />
                    </div>
                    <div>
                        <label className={labelClass}>UAN Number</label>
                        <input type="text" name="uan" value={data.uan} onChange={handleChange} className={inputClass} placeholder="100XXXXXXXXX" />
                    </div>
                    <div>
                        <label className={labelClass}>PF Number</label>
                        <input type="text" name="pfNumber" value={data.pfNumber} onChange={handleChange} className={inputClass} placeholder="MH/BAN/XXXXX" />
                    </div>
                    <div>
                        <label className={labelClass}>Workdays</label>
                        <input type="number" name="workdays" value={data.workdays} onChange={handleChange} className={inputClass} />
                    </div>
                    <div>
                        <label className={labelClass}>LOP</label>
                        <input type="number" name="lop" value={data.lop} onChange={handleChange} className={inputClass} />
                    </div>
                </div>
            </div>

            <div>
                <h3 className={sectionHeaderClass}>Earnings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.keys(data.earnings).map(key => (
                        <div key={key}>
                            <label className={labelClass}>{key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}</label>
                            <input type="number" name={`earnings.${key}`} value={data.earnings[key]} onChange={handleChange} className={inputClass} />
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <h3 className={sectionHeaderClass}>Deductions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.keys(data.deductions).map(key => (
                        <div key={key}>
                            <label className={labelClass}>{key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}</label>
                            <input type="number" name={`deductions.${key}`} value={data.deductions[key]} onChange={handleChange} className={inputClass} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PayslipForm;
