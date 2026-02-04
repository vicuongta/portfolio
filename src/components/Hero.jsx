export default function Hero() {
    return (
        <section id="home" className="min-h-screen flex items-center" style={{ background: 'linear-gradient(to bottom, #FBFBFB, #E8E8E8)' }}>
            <div className="mx-auto px-6 w-full">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Left Column - Content */}
                    <div className="space-y-6">
                        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                            I build things that work
                        </h1>

                        <p className="text-lg text-gray-600 max-w-lg">
                            Full-stack developer crafting clean, functional web applications. I write code that matters and design experiences that last.
                        </p>

                        <div className="flex gap-4">
                            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                                Portfolio
                            </button>
                            <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                                Contact
                            </button>
                        </div>
                    </div>

                    {/* Right Column - Image */}
                    <div className="relative">
                        <div className="rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src="/images/hero.png"
                                alt="Working professionals"
                                className="w-full h-auto object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
