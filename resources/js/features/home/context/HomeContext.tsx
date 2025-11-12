import { createContext, useContext, ReactNode } from 'react';

interface HomeContextType {
    title: string;
}

const HomeContext = createContext<HomeContextType | undefined>(undefined);

export function HomeProvider({ children }: { children: ReactNode }) {
    const value: HomeContextType = {
        title: 'Welcome Home',
    };

    return <HomeContext.Provider value={value}>{children}</HomeContext.Provider>;
}

export function useHomeContext() {
    const context = useContext(HomeContext);
    if (context === undefined) {
        throw new Error('useHomeContext must be used within a HomeProvider');
    }
    return context;
}
