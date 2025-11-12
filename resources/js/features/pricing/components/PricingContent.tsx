import { usePricingContext } from '../context/PricingContext';
import { usePricingData } from '../hooks/usePricingData';
import { PricingCard } from './PricingCard';

export function PricingContent() {
    const { selectedPlan } = usePricingContext();
    const { plans } = usePricingData();

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="mb-4 text-4xl font-bold text-gray-900">
                        Simple, Transparent Pricing
                    </h1>
                    <p className="text-xl text-gray-600">
                        Choose the perfect plan for your needs
                    </p>
                    {selectedPlan && (
                        <p className="mt-4 text-sm text-blue-600">
                            Selected: {selectedPlan}
                        </p>
                    )}
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {plans.map((plan) => (
                        <PricingCard key={plan.id} plan={plan} />
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <a
                        href="/"
                        className="inline-block rounded-lg border border-gray-300 bg-white px-6 py-3 text-gray-700 hover:bg-gray-50 transition"
                    >
                        Back to Home
                    </a>
                </div>
            </div>
        </div>
    );
}
