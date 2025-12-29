export interface User{
    id: string;
    email: string;
    role: 'admin' | 'coach' | 'player';
    firstName: string;
    lastName: string;
    avatar?: string;
}

export interface Player{
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    dateOfBirth: string;
    position: string;
    teamId: string;
    teamName?: string;
    status: 'active' | 'inactive';
    avatar?: string;
    waiver: string;
    emergencyContact?: {
        name: string;
        relationship: string;
        phone: string;
        email?: string;
    };
    height?: string;
}

export interface Coach {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    teamIds: string[];
    teamNames?: string[];
    status: 'active' | 'inactive';
    avatar?: string;
}

export interface Team {
    id: string;
    name: string;
    ageGroup: string;
    season: string;
    coachId?: string;
    coachName?: string;
    playerCount: number;
    createdAt: string;
}

export interface DashboardStats{
    totalPlayers: number;
    totalCoaches: number;
    totalTeams: number;
}