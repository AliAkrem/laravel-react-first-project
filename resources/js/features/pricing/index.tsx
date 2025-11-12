import { Head } from '@inertiajs/react';
import { PricingProvider } from './context/PricingContext';
import { PricingContent } from './components/PricingContent';

export default function Pricing() {
    return (
        <PricingProvider>
            <Head title="Pricing" />
            <PricingContent />
        </PricingProvider>
    );
}
