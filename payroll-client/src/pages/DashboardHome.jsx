import React, { useState, useEffect } from 'react';
import {
    GraduationCap,
    CheckCircle,
    IndianRupee
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import api from '../utils/api';

const StatCard = ({ title, value, subtitle, icon: Icon, color, trend, onClick }) => (
    <div
        onClick={onClick}
        className={`bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all relative overflow-hidden group cursor-pointer active:scale-95`}
    >
        <div className="flex justify-between items-start mb-4">
            <div>
                <p className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-1">{title}</p>
                <h3 className="text-3xl font-black text-gray-900">{value}</h3>
            </div>
            <div className={`p-3 rounded-2xl ${color} shadow-lg shadow-gray-100`}>
                <Icon className="w-6 h-6" />
            </div>
        </div>
        <div className="flex items-center">
            <span className={`text-xs font-bold px-2 py-1 rounded-full ${trend?.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-500'}`}>
                {subtitle}
            </span>
            {trend && (
                <span className="ml-2 text-xs font-bold text-gray-400">{trend} vs last month</span>
            )}
        </div>
        {/* Subtle design element */}
        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-gray-50 rounded-full opacity-50 group-hover:scale-125 transition-transform duration-500"></div>
    </div>
);

const DashboardHome = () => {
    const navigate = useNavigate();
    const [tutorCount, setTutorCount] = useState(0);
    const [paymentCount, setPaymentCount] = useState(0);
    const [totalPayout, setTotalPayout] = useState(0);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/payslips/stats');
                const { tutorCount, paymentCount, totalPayout } = response.data;
                setTutorCount(tutorCount);
                setPaymentCount(paymentCount);
                setTotalPayout(totalPayout);
            } catch (error) {
                console.error('Error fetching dashboard stats:', error);
            }
        };

        fetchStats();
    }, []);

    return (
        <div className="space-y-10 animate-in fade-in duration-500">
            {/* Welcome Header */}
            <div>
                <h1 className="text-3xl font-black text-gray-900 mb-2">Payroll Dashboard</h1>
                <p className="text-gray-500 font-medium">Analytics overview for employee management and payroll.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                    title="Total Tutors"
                    value={tutorCount}
                    subtitle="Certified Educators"
                    icon={GraduationCap}
                    color="bg-emerald-50 text-emerald-500"
                    trend="+0%"
                    onClick={() => navigate('/tutors')}
                />
                <StatCard
                    title="Processed Slips"
                    value={paymentCount}
                    subtitle="Current Month Count"
                    icon={CheckCircle}
                    color="bg-indigo-50 text-indigo-500"
                    trend="+0%"
                    onClick={() => navigate('/tutor-payments')}
                />
                <StatCard
                    title="Total Payout"
                    value={`₹${totalPayout.toLocaleString('en-IN', { minimumFractionDigits: 0 })}`}
                    subtitle="Payroll Outflow"
                    icon={IndianRupee}
                    color="bg-orange-50 text-orange-500"
                    trend="+0%"
                    onClick={() => navigate('/tutor-payments')}
                />
            </div>
        </div>
    );
};

export default DashboardHome;
