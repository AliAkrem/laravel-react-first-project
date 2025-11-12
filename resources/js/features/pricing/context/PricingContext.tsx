import { createContext, useContext, ReactNode, useState } from 'react';

interface PricingContextType {
    selectedPlan: string | null;
    selectPlan: (plan: string) => void;
}

const PricingContext = createContext<PricingContextType | undefined>(undefined);

export function PricingProvider({ children }: { children: ReactNode }) {
    const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

    const selectPlan = (plan: string) => {
        setSelectedPlan(plan);
    };

    return (
        <PricingContext.Provider value={{ selectedPlan, selectPlan }}>
            {children}
        </PricingContext.Provider>
    );
}

export function usePricingContext() {
    const context = useContext(PricingContext);
    if (context === undefined) {
        throw new Error('usePricingContext must be used within a PricingProvider');
    }
    return context;
}
