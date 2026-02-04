export default function Skills() {
    return (
        <section id="skills" className="py-20" style={{ backgroundColor: '#FBFBFB' }}>
            <div className="max-w-6xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">Skills</p>
                    <h2 className="text-4xl font-bold mb-4">What I work with every day</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        I focus on building solid foundations with modern tools. Clean code and thoughtful architecture are not negotiable.
                    </p>
                </div>

                {/* Skills Grid */}
                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    {/* Frontend */}
                    <div className="text-center">
                        <div className="flex justify-center mb-4">
                            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold mb-2">Frontend development</h3>
                        <p className="text-gray-600 text-sm">
                            React, JavaScript, HTML, CSS, and responsive design patterns.
                        </p>
                    </div>

                    {/* Backend */}
                    <div className="text-center">
                        <div className="flex justify-center mb-4">
                            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold mb-2">Backend systems</h3>
                        <p className="text-gray-600 text-sm">
                            Node.js, databases, APIs, and server-side logic that scales.
                        </p>
                    </div>

                    {/* Full-stack */}
                    <div className="text-center">
                        <div className="flex justify-center mb-4">
                            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold mb-2">Full-stack work</h3>
                        <p className="text-gray-600 text-sm">
                            End-to-end application development from concept to deployment.
                        </p>
                    </div>
                </div>

                {/* CTA Links */}
                <div className="flex justify-center gap-4 text-sm">
                    <a href="#learn" className="text-gray-700 hover:text-gray-900 transition-colors">
                        Learn
                    </a>
                    <a href="#more" className="text-gray-700 hover:text-gray-900 transition-colors flex items-center gap-1">
                        More
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
}
