import { Head } from '@inertiajs/react';
import { HomeContent } from './components/HomeContent';
import { HomeProvider } from './context/HomeContext';

export default function Home() {
    return (
        <HomeProvider>
            <Head title="Home" />
            <HomeContent />
        </HomeProvider>
    );
}
