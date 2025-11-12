import { useHomeContext } from '../context/HomeContext';
import { useHomeData } from '../hooks/useHomeData';

export function HomeContent() {
    const { title } = useHomeContext();
    const { isLoaded } = useHomeData();

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-6">
            <div className="max-w-4xl text-center">
                <h1 className="mb-4 text-5xl font-bold text-gray-900">
                    {title}
                </h1>
                <p className="mb-8 text-xl text-gray-600">
                    Build amazing applications with Laravel and React
                </p>
                {isLoaded && (
                    <div className="flex gap-4 justify-center">
                        <a
                            href="/about"
                            className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 transition"
                        >
                            Learn More
                        </a>
                        <a
                            href="/pricing"
                            className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-gray-700 hover:bg-gray-50 transition"
                        >
                            View Pricing
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
}
