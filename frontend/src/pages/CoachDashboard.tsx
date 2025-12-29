import { Calendar, Users, Shield, Clock, Bell, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const coachStats = [
    {
        title: 'My Teams',
        value: '3',
        subtitle: 'Active teams',
        icon: Shield,
        color: 'text-primary',
    },
    {
        title: 'Total Players',
        value: '42',
        subtitle: 'Under my coaching',
        icon: Users,
        color: 'text-info',
    },
    {
        title: 'This Week',
        value: '8',
        subtitle: 'Training sessions',
        icon: Calendar,
        color: 'text-success',
    },
    {
        title: 'Attendance',
        value: '91%',
        subtitle: 'Last 30 days',
        icon: CheckCircle,
        color: 'text-warning',
    },
];

const myTeams = [
    {
        name: 'U-18 Boys',
        players: 16,
        nextSession: 'Today at 5:00 PM',
        level: 'Advanced',
    },
    {
        name: 'U-16 Boys',
        players: 14,
        nextSession: 'Tomorrow at 4:00 PM',
        level: 'Intermediate',
    },
    {
        name: 'U-14 Boys',
        players: 12,
        nextSession: 'Wednesday at 3:30 PM',
        level: 'Beginner',
    },
    ];

    const upcomingEvents = [
    {
        title: 'U-18 Training Session',
        time: 'Today at 5:00 PM',
        team: 'U-18 Boys',
        type: 'training',
        location: 'Main Field',
    },
    {
        title: 'Match vs City FC',
        time: 'Saturday at 3:00 PM',
        team: 'U-18 Boys',
        type: 'match',
        location: 'City Stadium',
    },
    {
        title: 'U-16 Training Session',
        time: 'Tomorrow at 4:00 PM',
        team: 'U-16 Boys',
        type: 'training',
        location: 'Training Ground A',
    },
    {
        title: 'Team Meeting',
        time: 'Friday at 2:00 PM',
        team: 'U-14 Boys',
        type: 'meeting',
        location: 'Club House',
    },
    ];

    const reminders = [
    {
        title: 'Submit team lineup for Saturday match',
        due: 'Due in 2 days',
        priority: 'high',
    },
    {
        title: 'Complete attendance records',
        due: 'Due by end of week',
        priority: 'medium',
    },
    {
        title: 'Review player performance reports',
        due: 'Due next week',
        priority: 'low',
    },
];

const getEventTypeColor = (type: string) => {
    switch (type) {
        case 'training':
        return 'bg-blue-100 text-blue-800';
        case 'match':
        return 'bg-green-100 text-green-800';
        case 'meeting':
        return 'bg-purple-100 text-purple-800';
        default:
        return 'bg-gray-100 text-gray-800';
    }
};

const getPriorityColor = (priority: string) => {
    switch (priority) {
        case 'high':
        return 'bg-red-100 text-red-800';
        case 'medium':
        return 'bg-yellow-100 text-yellow-800';
        case 'low':
        return 'bg-gray-100 text-gray-800';
        default:
        return 'bg-gray-100 text-gray-800';
    }
};

export default function CoachDashboard() {
    return (
        <div>
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Coach Dashboard</h1>
                <p className="text-gray-500 mt-1">
                Manage your teams and track their progress.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {coachStats.map((stat) => {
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

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                {/* My Teams */}
                <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>My Teams</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                    {myTeams.map((team) => (
                        <div
                        key={team.name}
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                        <div className="flex items-center space-x-4">
                            <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Shield className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                            <div className="flex items-center space-x-2">
                                <h3 className="font-semibold text-gray-900">{team.name}</h3>
                                <Badge variant="outline" className="text-xs">
                                {team.level}
                                </Badge>
                            </div>
                            <p className="text-sm text-gray-500">{team.players} players</p>
                            <div className="flex items-center mt-1 text-xs text-gray-600">
                                <Clock className="w-3 h-3 mr-1" />
                                {team.nextSession}
                            </div>
                            </div>
                        </div>
                        <button className="px-4 py-2 text-sm font-medium text-primary hover:bg-primary/5 rounded-lg transition-colors">
                            View Team
                        </button>
                        </div>
                    ))}
                    </div>
                </CardContent>
                </Card>

                {/* Reminders */}
                <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Reminders</CardTitle>
                    <Bell className="w-5 h-5 text-gray-400" />
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                    {reminders.map((reminder, index) => (
                        <div
                        key={index}
                        className="p-3 border border-gray-200 rounded-lg hover:shadow-sm transition-shadow"
                        >
                        <div className="flex items-start justify-between mb-2">
                            <p className="text-sm font-medium text-gray-900 flex-1">
                            {reminder.title}
                            </p>
                            <Badge
                            variant="secondary"
                            className={`text-xs ${getPriorityColor(reminder.priority)}`}
                            >
                            {reminder.priority}
                            </Badge>
                        </div>
                        <p className="text-xs text-gray-500">{reminder.due}</p>
                        </div>
                    ))}
                    </div>
                </CardContent>
                </Card>
            </div>

            {/* Upcoming Events */}
            <Card>
                <CardHeader>
                <CardTitle>Upcoming Events & Schedule</CardTitle>
                </CardHeader>
                <CardContent>
                <div className="space-y-3">
                    {upcomingEvents.map((event, index) => (
                    <div
                        key={index}
                        className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                        <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Calendar className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                            <h3 className="font-semibold text-gray-900">{event.title}</h3>
                            <Badge
                            variant="secondary"
                            className={`text-xs ${getEventTypeColor(event.type)}`}
                            >
                            {event.type}
                            </Badge>
                        </div>
                        <p className="text-sm text-gray-600">{event.team}</p>
                        <div className="flex items-center mt-2 space-x-4 text-xs text-gray-500">
                            <div className="flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {event.time}
                            </div>
                            <div>📍 {event.location}</div>
                        </div>
                        </div>
                        <button className="px-3 py-1.5 text-sm font-medium text-primary hover:bg-primary/5 rounded-lg transition-colors">
                        Details
                        </button>
                    </div>
                    ))}
                </div>
                </CardContent>
            </Card>
        </div>
    );
}
