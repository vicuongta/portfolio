export default function About() {
    return (
        <section id="about" className="py-20" style={{ backgroundColor: '#FBFBFB' }}>
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Left Column - Content */}
                    <div>
                        <p className="text-sm text-gray-500 uppercase tracking-wider mb-4">About</p>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                            Built by someone who cares about the work
                        </h2>

                        <p className="text-gray-600 mb-8">
                            I started coding because I wanted to build things that solve real problems. Ten years later, that drive hasn't changed. I believe in writing code that's honest, maintainable, and built to last.
                        </p>

                        {/* Bullet Points */}
                        <div className="space-y-4 mb-8">
                            <div className="flex items-start gap-3">
                                <svg
                                    className="w-6 h-6 text-gray-700 shrink-0 mt-0.5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="text-gray-700">Clean code over clever tricks</span>
                            </div>

                            <div className="flex items-start gap-3">
                                <svg
                                    className="w-6 h-6 text-gray-700 shrink-0 mt-0.5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="text-gray-700">Problems solved matter more than hours logged</span>
                            </div>

                            <div className="flex items-start gap-3">
                                <svg
                                    className="w-6 h-6 text-gray-700 shrink-0 mt-0.5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="text-gray-700">Collaboration makes everything better</span>
                            </div>
                        </div>

                        {/* CTAs */}
                        <div className="flex gap-4">
                            <a
                                href="#resume"
                                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                            >
                                Resume
                            </a>
                            <a
                                href="#connect"
                                className="text-gray-700 hover:text-gray-900 transition-colors flex items-center gap-1 px-6 py-3"
                            >
                                Connect
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Right Column - Image */}
                    <div className="relative">
                        <img
                            src="/images/about.png"
                            alt="About me"
                            className="w-full h-auto rounded-2xl shadow-2xl object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
