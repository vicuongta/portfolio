export default function Projects() {
    const projects = [
        {
            title: "Task management app",
            description: "A collaborative platform for teams to organize and track work efficiently.",
            image: "/images/project1.png",
            tags: ["React", "Node.js", "MongoDB"]
        },
        {
            title: "Weather dashboard",
            description: "Real-time weather data with location search and detailed forecasts.",
            image: "/images/project2.png",
            tags: ["JavaScript", "API", "CSS"]
        },
        {
            title: "E-commerce store",
            description: "Full-featured shopping platform with cart, checkout, and payment integration.",
            image: "/images/project3.png",
            tags: ["React", "Stripe", "Express"]
        }
    ];

    return (
        <section id="projects" className="py-20" style={{ backgroundColor: '#E8E8E8' }}>
            <div className="max-w-6xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">Work</p>
                    <h2 className="text-4xl font-bold mb-4">Recent projects</h2>
                    <p className="text-gray-600">
                        Each project represents a problem solved and a lesson learned.
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    {projects.map((project, index) => (
                        <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                            {/* Project Image */}
                            <div className="aspect-video overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                />
                            </div>

                            {/* Project Info */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                                <p className="text-gray-600 text-sm mb-4">{project.description}</p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map((tag, i) => (
                                        <span
                                            key={i}
                                            className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* View Link */}
                                <a
                                    href="#view"
                                    className="text-sm text-gray-700 hover:text-gray-900 flex items-center gap-1"
                                >
                                    View
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                {/* All Projects Link */}
                <div className="text-center">
                    <a
                        href="#all-projects"
                        className="inline-block px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                    >
                        All projects
                    </a>
                </div>
            </div>
        </section>
    );
}
