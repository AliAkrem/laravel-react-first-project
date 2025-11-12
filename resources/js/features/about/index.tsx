import { Head } from '@inertiajs/react';
import { AboutProvider } from './context/AboutContext';
import { AboutContent } from './components/AboutContent';

export default function About() {
    return (
        <AboutProvider>
            <Head title="About" />
            <AboutContent />
        </AboutProvider>
    );
}
