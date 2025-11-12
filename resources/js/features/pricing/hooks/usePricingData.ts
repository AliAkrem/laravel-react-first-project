import { useState } from 'react';

export interface PricingPlan {
    id: string;
    name: string;
    price: number;
    period: string;
    features: string[];
    popular?: boolean;
}

export function usePricingData() {
    const [plans] = useState<PricingPlan[]>([
        {
            id: 'starter',
            name: 'Starter',
            price: 9,
            period: 'month',
            features: [
                'Up to 10 users',
                'Basic support',
                '5GB storage',
                'Email notifications',
            ],
        },
        {
            id: 'professional',
            name: 'Professional',
            price: 29,
            period: 'month',
            popular: true,
            features: [
                'Up to 50 users',
                'Priority support',
                '50GB storage',
                'Advanced analytics',
                'Custom integrations',
            ],
        },
        {
            id: 'enterprise',
            name: 'Enterprise',
            price: 99,
            period: 'month',
            features: [
                'Unlimited users',
                '24/7 dedicated support',
                'Unlimited storage',
                'Advanced security',
                'Custom development',
                'SLA guarantee',
            ],
        },
    ]);

    return {
        plans,
    };
}
