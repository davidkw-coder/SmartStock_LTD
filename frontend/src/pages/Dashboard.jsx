import React, { useState, useEffect } from 'react';
import { Package, Users, ShoppingCart, AlertTriangle, TrendingUp } from 'lucide-react';
import api from '../services/api';

const Dashboard = () => {
    const [stats, setStats] = useState({
        products: 0,
        suppliers: 0,
        sales: 0,
        lowStock: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // In a real app we'd fetch actual stats
        // const fetchStats = async () => { ... }

        // Simulating API loading
        setTimeout(() => {
            setStats({
                products: 124,
                suppliers: 14,
                sales: 842,
                lowStock: 5
            });
            setLoading(false);
        }, 500);
    }, []);

    const statCards = [
        { title: 'Total Products', value: stats.products, icon: Package, color: 'text-blue-600', bg: 'bg-blue-100' },
        { title: 'Total Suppliers', value: stats.suppliers, icon: Users, color: 'text-purple-600', bg: 'bg-purple-100' },
        { title: 'Total Sales', value: stats.sales, icon: ShoppingCart, color: 'text-green-600', bg: 'bg-green-100' },
        { title: 'Low Stock Alerts', value: stats.lowStock, icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-100' },
    ];

    if (loading) {
        return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div></div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
                <button className="btn btn-primary">
                    <TrendingUp className="w-4 h-4 mr-2" /> Generate Report
                </button>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {statCards.map((card, idx) => {
                    const Icon = card.icon;
                    return (
                        <div key={idx} className="card flex items-center p-6 space-x-4">
                            <div className={`p-4 rounded-full ${card.bg}`}>
                                <Icon className={`w-8 h-8 ${card.color}`} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500 truncate">{card.title}</p>
                                <p className="text-2xl font-semibold text-gray-900">{card.value}</p>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
                <div className="card">
                    <h3 className="text-lg font-medium text-gray-900 mb-4 border-b pb-2">Recent Sales</h3>
                    <div className="space-y-4">
                        {/* Simple mockup for list */}
                        <div className="flex justify-between items-center text-sm">
                            <span className="font-medium">#SAL-0042</span>
                            <span className="text-gray-500 text-xs">Today, 10:42 AM</span>
                            <span className="text-green-600 font-medium">+$240.00</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span className="font-medium">#SAL-0041</span>
                            <span className="text-gray-500 text-xs">Yesterday, 3:15 PM</span>
                            <span className="text-green-600 font-medium">+$1,450.00</span>
                        </div>
                    </div>
                </div>

                <div className="card border-l-4 border-l-red-500">
                    <h3 className="text-lg font-medium text-gray-900 mb-4 border-b pb-2 flex items-center text-red-600">
                        <AlertTriangle className="w-5 h-5 mr-2" /> Action Required: Low Stock
                    </h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center text-sm">
                            <span className="font-medium">iPhone 13 Pro</span>
                            <span className="text-red-500 font-medium">2 left</span>
                            <button className="text-primary-600 hover:underline text-xs">Reorder</button>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span className="font-medium">Samsung Galaxy S22</span>
                            <span className="text-red-500 font-medium">0 left</span>
                            <button className="text-primary-600 hover:underline text-xs">Reorder</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
