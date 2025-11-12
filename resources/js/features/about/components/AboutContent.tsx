import { useAboutContext } from '../context/AboutContext';
import { useAboutData } from '../hooks/useAboutData';

export function AboutContent() {
    const { companyName, description } = useAboutContext();
    const { team } = useAboutData();

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-6">
            <div className="max-w-4xl mx-auto">
                <h1 className="mb-4 text-4xl font-bold text-gray-900">
                    About {companyName}
                </h1>
                <p className="mb-12 text-xl text-gray-600">
                    {description}
                </p>

                <div className="mb-12">
                    <h2 className="mb-6 text-3xl font-semibold text-gray-900">
                        Our Mission
                    </h2>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        We're dedicated to creating innovative solutions that empower businesses
                        to succeed in the digital age. Our team combines cutting-edge technology
                        with user-centered design to deliver exceptional experiences.
                    </p>
                </div>

                <div>
                    <h2 className="mb-6 text-3xl font-semibold text-gray-900">
                        Our Team
                    </h2>
                    <div className="grid gap-6 md:grid-cols-3">
                        {team.map((member) => (
                            <div
                                key={member.name}
                                className="rounded-lg bg-white p-6 shadow-sm border border-gray-200"
                            >
                                <h3 className="mb-2 text-xl font-semibold text-gray-900">
                                    {member.name}
                                </h3>
                                <p className="text-gray-600">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-12">
                    <a
                        href="/"
                        className="inline-block rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 transition"
                    >
                        Back to Home
                    </a>
                </div>
            </div>
        </div>
    );
}
