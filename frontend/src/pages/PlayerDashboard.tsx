import { Calendar, Shield, TrendingUp, Trophy, Clock, Bell, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const playerStats = [
    {
        title: 'My Teams',
        value: '2',
        subtitle: 'Active teams',
        icon: Shield,
        color: 'text-primary',
    },
    {
        title: 'Training Sessions',
        value: '24',
        subtitle: 'This month',
        icon: Calendar,
        color: 'text-info',
    },
    {
        title: 'Attendance',
        value: '96%',
        subtitle: 'Last 30 days',
        icon: TrendingUp,
        color: 'text-success',
    },
    {
        title: 'Matches Played',
        value: '8',
        subtitle: 'This season',
        icon: Trophy,
        color: 'text-warning',
    },
];

const myTeams = [
    {
        name: 'U-18 Boys',
        position: 'Midfielder',
        coach: 'John Doe',
        nextSession: 'Today at 5:00 PM',
        jerseyNumber: '10',
    },
    {
        name: 'U-18 Development Squad',
        position: 'Midfielder',
        coach: 'Jane Smith',
        nextSession: 'Thursday at 6:00 PM',
        jerseyNumber: '7',
    },
];

const upcomingEvents = [
    {
        title: 'Team Training',
        time: 'Today at 5:00 PM',
        team: 'U-18 Boys',
        type: 'training',
        location: 'Main Field',
        mandatory: true,
    },
    {
        title: 'Match vs City FC',
        time: 'Saturday at 3:00 PM',
        team: 'U-18 Boys',
        type: 'match',
        location: 'City Stadium',
        mandatory: true,
    },
    {
        title: 'Fitness Assessment',
        time: 'Wednesday at 4:00 PM',
        team: 'U-18 Boys',
        type: 'assessment',
        location: 'Training Ground',
        mandatory: true,
    },
    {
        title: 'Development Squad Training',
        time: 'Thursday at 6:00 PM',
        team: 'U-18 Development Squad',
        type: 'training',
        location: 'Training Ground B',
        mandatory: false,
    },
];

const clubEvents = [
    {
        title: 'Annual Club BBQ',
        date: 'Next Sunday at 12:00 PM',
        description: 'Join us for food, fun, and team bonding',
        location: 'Club Grounds',
    },
    {
        title: 'Awards Ceremony',
        date: 'End of Season',
        description: 'Celebrating achievements and milestones',
        location: 'Club House',
    },
    {
        title: 'Fundraising Tournament',
        date: 'March 15th',
        description: 'Community tournament to support club activities',
        location: 'Main Stadium',
    },
];

const reminders = [
    {
        title: 'Bring medical clearance form',
        due: 'Before next training',
        priority: 'high',
    },
    {
        title: 'Equipment check - boots and shin guards',
        due: 'Before Saturday match',
        priority: 'medium',
    },
    {
        title: 'Review training materials',
        due: 'This week',
        priority: 'low',
    },
];

const getEventTypeColor = (type: string) => {
    switch (type) {
        case 'training':
        return 'bg-blue-100 text-blue-800';
        case 'match':
        return 'bg-green-100 text-green-800';
        case 'assessment':
        return 'bg-orange-100 text-orange-800';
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

export default function PlayerDashboard() {
    return (
        <div>
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Player Dashboard</h1>
                <p className="text-gray-500 mt-1">
                Track your progress and stay updated with team activities.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {playerStats.map((stat) => {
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
                            <div className="text-lg font-bold text-primary">
                                #{team.jerseyNumber}
                            </div>
                            </div>
                            <div>
                            <h3 className="font-semibold text-gray-900">{team.name}</h3>
                            <p className="text-sm text-gray-600">{team.position}</p>
                            <div className="flex items-center mt-1 space-x-3 text-xs text-gray-500">
                                <div className="flex items-center">
                                <Users className="w-3 h-3 mr-1" />
                                Coach: {team.coach}
                                </div>
                            </div>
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
                            <p className="text-sm font-medium text-gray-900 flex-1 pr-2">
                            {reminder.title}
                            </p>
                            <Badge
                            variant="secondary"
                            className={`text-xs flex-shrink-0 ${getPriorityColor(reminder.priority)}`}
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

            {/* My Team Events */}
            <Card className="mb-6">
                <CardHeader>
                <CardTitle>My Team Events & Schedule</CardTitle>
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
                        <div className="flex items-center space-x-2 mb-1 flex-wrap">
                            <h3 className="font-semibold text-gray-900">{event.title}</h3>
                            <Badge
                            variant="secondary"
                            className={`text-xs ${getEventTypeColor(event.type)}`}
                            >
                            {event.type}
                            </Badge>
                            {event.mandatory && (
                            <Badge variant="destructive" className="text-xs">
                                Mandatory
                            </Badge>
                            )}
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

            {/* Club Events */}
            <Card>
                <CardHeader>
                <CardTitle>Club Events</CardTitle>
                </CardHeader>
                <CardContent>
                <div className="space-y-3">
                    {clubEvents.map((event, index) => (
                    <div
                        key={index}
                        className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                        <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Trophy className="w-6 h-6 text-purple-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 mb-1">{event.title}</h3>
                        <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <div className="flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {event.date}
                            </div>
                            <div>📍 {event.location}</div>
                        </div>
                        </div>
                        <button className="px-3 py-1.5 text-sm font-medium text-primary hover:bg-primary/5 rounded-lg transition-colors">
                        Learn More
                        </button>
                    </div>
                    ))}
                </div>
                </CardContent>
            </Card>
        </div>
    );
}
