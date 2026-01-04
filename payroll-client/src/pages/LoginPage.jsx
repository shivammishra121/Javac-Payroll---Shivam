import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { Eye, EyeOff } from 'lucide-react';
import javacLogo from '../assets/javac.jpg';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        const result = await login(email, password);

        if (result.success) {
            Swal.fire({
                icon: 'success',
                title: 'Welcome Back!',
                text: 'Logged in successfully.',
                timer: 1500,
                showConfirmButton: false,
                background: '#ffffff',
                color: '#111827',
                iconColor: '#10b981'
            });
            navigate('/');
        } else {
            Swal.fire({
                icon: 'error',
                title: 'Login Failed',
                text: result.error,
                confirmButtonColor: '#10b981'
            });
        }
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-[450px] bg-white rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.05)] p-12">
                {/* Logo Section */}
                <div className="flex flex-col items-center mb-10">
                    <img src={javacLogo} alt="JAVAC Tutorial" className="h-12 mb-2 object-contain" />
                    <h1 className="text-[#111827] text-2xl font-black tracking-tight leading-none">
                        JAVAC Tutorial Payroll
                    </h1>
                </div>

                <div className="text-center mb-10">
                    <p className="text-gray-400 text-sm font-medium tracking-wide">
                        Sign in to JAVAC Tutorial Payroll Admin
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-[#111827] text-xs font-bold uppercase tracking-widest mb-3 ml-1">
                            Email address
                        </label>
                        <input
                            type="email"
                            placeholder="Enter Your Email Address"
                            className="w-full px-6 py-4 bg-white border border-gray-100 rounded-2xl text-sm focus:outline-none focus:border-[#10b981] focus:ring-4 focus:ring-[#10b981]/10 transition-all placeholder:text-gray-300"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-[#111827] text-xs font-bold uppercase tracking-widest mb-3 ml-1">
                            Password
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="password"
                                className="w-full px-6 py-4 bg-white border border-gray-100 rounded-2xl text-sm focus:outline-none focus:border-[#10b981] focus:ring-4 focus:ring-[#10b981]/10 transition-all placeholder:text-gray-300"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 transition-colors"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-4 bg-[#10b981] hover:bg-[#0da673] text-white font-bold rounded-2xl shadow-lg shadow-[#10b981]/20 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isLoading ? 'Signing in...' : 'Sign in'}
                        </button>
                    </div>
                </form>

                <div className="mt-12 text-center">
                    {/* <button
                        type="button"
                        onClick={() => navigate('/')}
                        className="text-gray-400 text-xs font-bold uppercase tracking-widest hover:text-gray-600 transition-colors flex items-center justify-center mx-auto"
                    >
                        <span className="mr-2">←</span> Return to Home
                    </button> */}
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
