import React, { useState } from 'react';
import {
    Settings,
    Mail,
    Globe,
    Server,
    Bell,
    Trash2,
    ShieldAlert,
    Save
} from 'lucide-react';
import Swal from 'sweetalert2';

const System = () => {
    const [settings, setSettings] = useState({
        siteName: 'JAVAC Tutorial',
        supportEmail: 'info@javac.com',
        maintenanceMode: false,
        smtpHost: 'smtp.gmail.com',
        smtpPort: '587',
        smtpUser: 'admin@javac.com',
        smtpPass: '••••••••••••',
        adminNotificationEmail: 'admin@javac.com'
    });

    const handleSave = (e) => {
        e.preventDefault();
        Swal.fire({
            icon: 'success',
            title: 'Settings Saved',
            text: 'Global configuration has been updated.',
            timer: 2000,
            showConfirmButton: false,
            background: '#ffffff',
            color: '#1e293b'
        });
    };

    const handleReset = () => {
        Swal.fire({
            title: 'Hard Reset System?',
            text: "CAUTION: This will permanently delete all Employees, admissions, and logs. This cannot be undone.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#1e293b',
            confirmButtonText: 'Yes, Reset Everything',
            background: '#ffffff',
            color: '#1e293b'
        }).then((result) => {
            if (result.isConfirmed) {
                Swal.fire({
                    icon: 'success',
                    title: 'System Reset',
                    text: 'All data has been cleared.',
                    background: '#ffffff',
                    color: '#1e293b'
                });
            }
        });
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-12">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 mb-2">System Settings</h1>
                    <p className="text-gray-500 font-medium">Configure global application settings and integrations.</p>
                </div>
                <button
                    onClick={handleSave}
                    className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95"
                >
                    <Save className="w-5 h-5 mr-2" />
                    Save Changes
                </button>
            </div>

            <div className="space-y-8">
                {/* General Configuration */}
                <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-50 bg-gray-50/30 flex items-center space-x-3">
                        <Globe className="w-5 h-5 text-emerald-500" />
                        <h3 className="text-sm font-bold text-gray-800 uppercase tracking-widest">General Configuration</h3>
                    </div>
                    <div className="p-8 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Site Name</label>
                                <input
                                    type="text"
                                    value={settings.siteName}
                                    onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                                    className="w-full px-5 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 outline-none font-medium transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Support Email</label>
                                <input
                                    type="email"
                                    value={settings.supportEmail}
                                    onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                                    className="w-full px-5 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 outline-none font-medium transition-all"
                                />
                            </div>
                        </div>
                        <div className="flex items-center space-x-3 pl-1 pt-2">
                            <input
                                type="checkbox"
                                id="maintenance"
                                checked={settings.maintenanceMode}
                                onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })}
                                className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                            />
                            <label htmlFor="maintenance" className="text-sm font-bold text-gray-600 cursor-pointer">Enable Maintenance Mode</label>
                        </div>
                    </div>
                </div>

                {/* SMTP Configuration */}
                <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-50 bg-gray-50/30 flex items-center space-x-3">
                        <Mail className="w-5 h-5 text-blue-500" />
                        <h3 className="text-sm font-bold text-gray-800 uppercase tracking-widest">SMTP Configuration (Email)</h3>
                    </div>
                    <div className="p-8 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">SMTP Host</label>
                                <input
                                    type="text"
                                    value={settings.smtpHost}
                                    onChange={(e) => setSettings({ ...settings, smtpHost: e.target.value })}
                                    placeholder="smtp.gmail.com"
                                    className="w-full px-5 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 outline-none font-medium transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">SMTP Port</label>
                                <input
                                    type="text"
                                    value={settings.smtpPort}
                                    onChange={(e) => setSettings({ ...settings, smtpPort: e.target.value })}
                                    placeholder="587"
                                    className="w-full px-5 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 outline-none font-medium transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">SMTP User</label>
                                <input
                                    type="text"
                                    value={settings.smtpUser}
                                    onChange={(e) => setSettings({ ...settings, smtpUser: e.target.value })}
                                    className="w-full px-5 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 outline-none font-medium transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">SMTP Password</label>
                                <input
                                    type="password"
                                    value={settings.smtpPass}
                                    onChange={(e) => setSettings({ ...settings, smtpPass: e.target.value })}
                                    className="w-full px-5 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 outline-none font-medium transition-all"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Notifications */}
                <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-50 bg-gray-50/30 flex items-center space-x-3">
                        <Bell className="w-5 h-5 text-orange-500" />
                        <h3 className="text-sm font-bold text-gray-800 uppercase tracking-widest">Notifications</h3>
                    </div>
                    <div className="p-8 space-y-4">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Admin Notification Email</label>
                            <input
                                type="email"
                                value={settings.adminNotificationEmail}
                                onChange={(e) => setSettings({ ...settings, adminNotificationEmail: e.target.value })}
                                className="w-full px-5 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 outline-none font-medium transition-all"
                            />
                        </div>
                        <p className="text-xs text-gray-400 font-medium pl-1">Receive alerts for new enquiries and admissions.</p>
                    </div>
                </div>

                {/* Danger Zone */}
                {/* <div className="bg-red-50/30 rounded-[32px] border border-red-100 overflow-hidden">
                    <div className="p-6 border-b border-red-50 bg-red-50/50 flex items-center space-x-3">
                        <ShieldAlert className="w-5 h-5 text-red-500" />
                        <h3 className="text-sm font-bold text-red-800 uppercase tracking-widest">Danger Zone</h3>
                    </div>
                    <div className="p-8 flex items-center justify-between">
                        <div>
                            <p className="text-sm font-bold text-gray-800 mb-1">Reset System Data</p>
                            <p className="text-xs text-gray-500 font-medium">Permanently delete all Employees, admissions, and logs.</p>
                        </div>
                        <button
                            onClick={handleReset}
                            className="flex items-center px-6 py-3 bg-white border-2 border-red-100 text-red-600 rounded-2xl font-bold shadow-sm hover:bg-red-50 hover:border-red-200 transition-all active:scale-95"
                        >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Reset All Data
                        </button>
                    </div>
                </div> */}
            </div>
        </div>
    );
};

export default System;
