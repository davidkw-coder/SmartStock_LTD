import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Package,
    Users,
    UserPlus,
    ShoppingCart,
    FileText,
    LogOut,
    TrendingUp
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const { logout, user } = useAuth();
    const isAdmin = user?.role === 'admin';

    const links = [
        { to: '/', label: 'Dashboard', icon: LayoutDashboard },
        { to: '/products', label: 'Products', icon: Package },
        { to: '/suppliers', label: 'Suppliers', icon: Users },
        { to: '/stock', label: 'Stock Entries', icon: TrendingUp },
        { to: '/sales', label: 'Sales', icon: ShoppingCart },
        { to: '/reports', label: 'Reports', icon: FileText },
    ];

    if (isAdmin) {
        links.push({ to: '/users', label: 'Users', icon: UserPlus });
    }

    return (
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-full">
            <div className="h-16 flex items-center px-6 border-b border-gray-200">
                <h1 className="text-xl font-bold text-primary-600">SmartStock Ltd</h1>
            </div>

            <nav className="flex-1 overflow-y-auto py-4">
                <ul className="space-y-1 px-3">
                    {links.map((link) => {
                        const Icon = link.icon;
                        return (
                            <li key={link.to}>
                                <NavLink
                                    to={link.to}
                                    className={({ isActive }) =>
                                        `flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                                            ? 'bg-primary-50 text-primary-700'
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                        }`
                                    }
                                >
                                    <Icon className="w-5 h-5 mr-3" />
                                    {link.label}
                                </NavLink>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <div className="p-4 border-t border-gray-200">
                <button
                    onClick={logout}
                    className="flex items-center w-full px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                >
                    <LogOut className="w-5 h-5 mr-3" />
                    Logout
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
