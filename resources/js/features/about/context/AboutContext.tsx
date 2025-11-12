import { createContext, useContext, ReactNode } from 'react';

interface AboutContextType {
    companyName: string;
    description: string;
}

const AboutContext = createContext<AboutContextType | undefined>(undefined);

export function AboutProvider({ children }: { children: ReactNode }) {
    const value: AboutContextType = {
        companyName: 'Your Company',
        description: 'Building the future of web applications',
    };

    return <AboutContext.Provider value={value}>{children}</AboutContext.Provider>;
}

export function useAboutContext() {
    const context = useContext(AboutContext);
    if (context === undefined) {
        throw new Error('useAboutContext must be used within an AboutProvider');
    }
    return context;
}
