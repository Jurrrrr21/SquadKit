import { Users, Calendar, GraduationCap, Shield, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const stats = [
  {
    title: 'Total Players',
    value: '156',
    subtitle: 'Active',
    icon: Users,
    color: 'text-primary',
  },
  {
    title: 'Total Coaches',
    value: '12',
    subtitle: 'Active',
    icon: GraduationCap,
    color: 'text-info',
  },
  {
    title: 'Total Teams',
    value: '8',
    subtitle: 'Active',
    icon: Shield,
    color: 'text-success',
  },
  {
    title: 'Attendance Rate',
    value: '94%',
    subtitle: 'Last 30 days',
    icon: TrendingUp,
    color: 'text-warning',
  },
];

export default function Dashboard() {
    return (
    <div>
        {/* Page Header */}
        <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-500 mt-1">
            Welcome back! Here's what's happening with your sports club.
            </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat) => {
            const Icon = stat.icon;
            return (
                <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-gray-600">
                    {stat.title}
                    </CardTitle>
                    <Icon className={`w-5 h-5 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-gray-900">
                    {stat.value}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{stat.subtitle}</p>
                </CardContent>
                </Card>
            );
            })}
        </div>

        {/* Additional Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Upcoming Events */}
            <Card>
            <CardHeader>
                <CardTitle>Upcoming Events</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                <div className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary-light/10 rounded-lg flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900">Team Training</p>
                    <p className="text-sm text-gray-500">Today at 5:00 PM</p>
                    </div>
                </div>
                <div className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary-light/10 rounded-lg flex items-center justify-center">
                    <Shield className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900">Match vs City FC</p>
                    <p className="text-sm text-gray-500">Saturday at 3:00 PM</p>
                    </div>
                </div>
                </div>
            </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
            <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-success rounded-full mt-2"></div>
                    <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">
                        <span className="font-medium">John Smith</span> added to U-18 team
                    </p>
                    <p className="text-xs text-gray-500">2 hours ago</p>
                    </div>
                </div>
                <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-info rounded-full mt-2"></div>
                    <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">
                        <span className="font-medium">Sarah Jones</span> profile updated
                    </p>
                    <p className="text-xs text-gray-500">5 hours ago</p>
                    </div>
                </div>
                <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-warning rounded-full mt-2"></div>
                    <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">
                        New coach <span className="font-medium">Mike Brown</span> registered
                    </p>
                    <p className="text-xs text-gray-500">1 day ago</p>
                    </div>
                </div>
                </div>
            </CardContent>
            </Card>
        </div>
    </div>
    );
}
