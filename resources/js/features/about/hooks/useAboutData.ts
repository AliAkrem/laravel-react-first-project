import { useState } from 'react';

interface TeamMember {
    name: string;
    role: string;
}

export function useAboutData() {
    const [team] = useState<TeamMember[]>([
        { name: 'John Doe', role: 'CEO & Founder' },
        { name: 'Jane Smith', role: 'CTO' },
        { name: 'Mike Johnson', role: 'Lead Developer' },
    ]);

    return {
        team,
    };
}
