export default function CTA() {
    return (
        <section id="cta" className="relative py-32 overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/images/cta.png"
                    alt="Workspace"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ backgroundColor: 'rgba(251, 251, 251, 0.85)' }}></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                    Ready to build something
                </h2>
                <p className="text-gray-600 mb-8 text-lg">
                    Let's talk about your next project or how I can help your team.
                </p>

                <div className="flex justify-center gap-4">
                    <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                        Portfolio
                    </button>
                    <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                        Contact
                    </button>
                </div>
            </div>
        </section>
    );
}
