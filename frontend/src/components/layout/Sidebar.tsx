import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    GraduationCap,
    Shield,
    Calendar,
    BarChart3,
    Settings,
} from 'lucide-react';

const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Players', href: '/players', icon: Users },
    { name: 'Coaches', href: '/coaches', icon: GraduationCap },
    { name: 'Teams', href: '/teams', icon: Shield },
    { name: 'Schedule', href: '/schedule', icon: Calendar },
    { name: 'Reports', href: '/reports', icon: BarChart3 },
    { name: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
    const location = useLocation();

    return (
        <div className="flex flex-col w-64 bg-primary-dark min-h-screen">
        {/* Logo */}
        <div className="flex items-center justify-center h-16 px-4 bg-primary-dark border-b border-primary">
            <h1 className="text-xl font-bold text-primary">SquadKit</h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
            {navigation.map((item) => {
                const isActive = location.pathname === item.href;
                const Icon = item.icon;
            
                return (
                    <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                        isActive
                        ? 'bg-primary text-white'
                        : 'text-gray-500 hover:bg-primary hover:text-white'
                    }`}
                    >
                    <Icon className="w-5 h-5 mr-3" />
                    {item.name}
                    </Link>
                );
            })}
        </nav>

        {/* Footer */}
        <div className="px-4 py-4 border-t border-primary">
            <p className="text-xs text-gray-400 text-center">
            © 2025 Sports Club Manager
            </p>
        </div>
        </div>
    );
}