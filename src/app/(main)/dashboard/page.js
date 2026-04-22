'use client';
import { API_URL, authFetch } from '@/config/api';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FaWalking, FaTint, FaBed, FaSmile, FaPlus, FaQuoteLeft, FaBurn } from 'react-icons/fa';

export default function DashboardPage() {
    const [userName, setUserName] = useState('');
    const [stats, setStats] = useState({ duration: 0, calories: 0 });
    const [healthMetrics, setHealthMetrics] = useState({ water: 0, sleep: 0, mood: 'Not Set' });

    useEffect(() => {
        fetchUserProfile();
        fetchStats();
        fetchHealthMetrics();
    }, []);

    const fetchUserProfile = async () => {
        try {
            const res = await authFetch(`${API_URL}/api/profile`, {
                credentials: 'include'
            });
            if (res.ok) {
                const data = await res.json();
                setUserName(data.name || 'User');
            }
        } catch (error) {
            console.error('Error fetching profile:', error);
            setUserName('User');
        }
    };

    const fetchStats = async () => {
        try {
            const res = await authFetch(`${API_URL}/api/activities/stats`, {
                credentials: 'include'
            });
            if (res.ok) {
                const data = await res.json();
                setStats(data);
            }
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    };

    const fetchHealthMetrics = async () => {
        try {
            const res = await authFetch(`${API_URL}/api/health/today`, {
                credentials: 'include'
            });
            if (res.ok) {
                const data = await res.json();
                setHealthMetrics(data);
            }
        } catch (error) {
            console.error('Error fetching health metrics:', error);
        }
    };

    const updateWater = async () => {
        const newValue = parseInt(healthMetrics.water) + 1;
        if (newValue > 8) return;
        try {
            const res = await authFetch(`${API_URL}/api/health`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ type: 'Water', value: newValue.toString() })
            });
            if (res.ok) {
                setHealthMetrics(prev => ({ ...prev, water: newValue.toString() }));
            }
        } catch (error) {
            console.error('Error updating water:', error);
        }
    };

    const metrics = [
        { title: 'Active Time', value: stats.duration, goal: '60', unit: 'min', icon: FaWalking, color: 'text-purple-600', bg: 'bg-purple-50' },
        { title: 'Calories', value: stats.calories, goal: '500', unit: 'kcal', icon: FaBurn, color: 'text-orange-600', bg: 'bg-orange-50' },
        { title: 'Water', value: healthMetrics.water, goal: '8', unit: 'cups', icon: FaTint, color: 'text-blue-600', bg: 'bg-blue-50' },
        { title: 'Sleep', value: healthMetrics.sleep, goal: '8', unit: 'hrs', icon: FaBed, color: 'text-purple-600', bg: 'bg-purple-50' },
    ];

    const quotes = [
        "The groundwork for all happiness is health. – Leigh Hunt",
        "Take care of your body. It's the only place you have to live. – Jim Rohn",
        "Health is a state of body. Wellness is a state of being. – J. Stanford",
    ];
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

    return (
        <div className="space-y-8">
            {/* Welcome & Quote Section */}
            <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Namaste, {userName} 🙏
                    </h1>
                    <p className="text-gray-600 mt-2">Here's your daily wellness overview. You're doing great!</p>
                </div>
                <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white relative overflow-hidden">
                    <FaQuoteLeft className="absolute top-4 left-4 text-purple-400 text-4xl opacity-50" />
                    <p className="relative z-10 font-medium italic text-lg pt-4">"{randomQuote}"</p>
                </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {metrics.map((metric) => {
                    const Icon = metric.icon;
                    return (
                        <div key={metric.title} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`w-12 h-12 rounded-full ${metric.bg} flex items-center justify-center`}>
                                    <Icon className={`text-xl ${metric.color}`} />
                                </div>

                            </div>
                            <h3 className="text-sm font-medium text-gray-500 mb-1">{metric.title}</h3>
                            <div className="flex items-baseline gap-2">
                                <span className="text-3xl font-bold text-gray-900">{metric.value}</span>
                                <span className="text-sm text-gray-400">/ {metric.goal} {metric.unit}</span>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Quick Actions & Daily Tips */}
            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Link href="/dashboard/activities" className="p-4 rounded-xl border border-dashed border-gray-300 hover:border-purple-500 hover:bg-purple-50 transition-all group text-center block">
                            <div className="w-10 h-10 mx-auto bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mb-3 group-hover:scale-110 transition-transform">
                                <FaWalking />
                            </div>
                            <span className="font-medium text-gray-700 group-hover:text-purple-700">Activity Log</span>
                        </Link>
                        <Link href="/dashboard/health/log" className="p-4 rounded-xl border border-dashed border-gray-300 hover:border-blue-500 hover:bg-blue-50 transition-all group text-center block">
                            <div className="w-10 h-10 mx-auto bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-3 group-hover:scale-110 transition-transform">
                                <FaTint />
                            </div>
                            <span className="font-medium text-gray-700 group-hover:text-blue-700">Log Water</span>
                        </Link>
                        <Link href="/dashboard/health/log" className="p-4 rounded-xl border border-dashed border-gray-300 hover:border-purple-500 hover:bg-purple-50 transition-all group text-center block">
                            <div className="w-10 h-10 mx-auto bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mb-3 group-hover:scale-110 transition-transform">
                                <FaBed />
                            </div>
                            <span className="font-medium text-gray-700 group-hover:text-purple-700">Log Sleep</span>
                        </Link>
                    </div>
                </div>

                <div className="bg-orange-50 rounded-xl p-6 border border-orange-100">
                    <h2 className="text-lg font-bold text-orange-800 mb-4">Daily Tip 💡</h2>
                    <p className="text-orange-700 text-sm leading-relaxed">
                        "Drink a glass of warm water with lemon first thing in the morning to aid digestion and boost your immune system."
                    </p>
                    <div className="mt-4 pt-4 border-t border-orange-200">
                        <p className="text-xs font-semibold text-orange-600 uppercase tracking-wide">Ayurveda Wisdom</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
