import { usePricingContext } from '../context/PricingContext';
import { PricingPlan } from '../hooks/usePricingData';

interface PricingCardProps {
    plan: PricingPlan;
}

export function PricingCard({ plan }: PricingCardProps) {
    const { selectPlan, selectedPlan } = usePricingContext();

    const isSelected = selectedPlan === plan.id;

    return (
        <div
            className={`flex flex-col rounded-lg border-2 bg-white p-8 shadow-sm transition ${
                plan.popular ? 'relative border-blue-600' : isSelected ? 'border-blue-400' : 'border-gray-200'
            }`}
        >
            {plan.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-4 py-1 text-sm font-semibold text-white">
                    Most Popular
                </span>
            )}

            <h3 className="mb-2 text-2xl font-bold text-gray-900">{plan.name}</h3>
            <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
                <span className="text-gray-600">/{plan.period}</span>
            </div>

            <ul className="mb-8 flex-grow space-y-3">
                {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                        <svg className="mr-2 h-5 w-5 flex-shrink-0 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                    </li>
                ))}
            </ul>

            <button
                onClick={() => selectPlan(plan.id)}
                className={`w-full rounded-lg px-6 py-3 font-semibold transition ${
                    plan.popular ? 'bg-blue-600 text-white hover:bg-blue-700' : 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                }`}
            >
                {isSelected ? 'Selected' : 'Choose Plan'}
            </button>
        </div>
    );
}
