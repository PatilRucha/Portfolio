const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-black">
      <div className="max-w-6xl mx-auto px-4">
        {/* Contact Header */}
        <div className="mb-16">
          <h2 className="text-6xl md:text-7xl font-white text-white mb-8">
            CONTACT
          </h2>
          <div className="w-32 h-2 bg-gradient-to-r from-yellow-400 via-blue-600 to-red-600"></div>
        </div>

        {/* Existing Contact Info */}
        <div className="grid lg:grid-cols-2 gap-16 mb-16">
          <div className="border-4 border-white p-12">
            <h3 className="text-3xl font-white text-white mb-8">Let’s Build Intelligent Systems Together</h3>
            <p className="text-xl text-white font-medium mb-8 leading-relaxed">
              I’m exploring full-time AI/ML and Software Engineering roles for 2026 where I can apply my experience in multimodal ML, data engineering, and scalable system design.
              With a strong foundation in research, real-world ML pipelines, and modern cloud technologies, I enjoy turning complex problems into reliable, production-ready solutions.
            </p>
            <p className="text-lg text-white leading-relaxed">
             If you're looking for someone who can analyze, design, and deliver, while collaborating effectively across teams I'd love to connect.
            </p>
          </div>

          <div className="space-y-8">
            <div className="border-l-4 border-white pl-8">
              <h4 className="text-2xl font-white text-white mb-4">EMAIL</h4>
              <a
                href="mailto:patilruchira113@gmail.com"
                className="text-xl text-white font-medium hover:underline"
              >
                patilruchira113@gmail.com
              </a>
            </div>

            <div className="border-l-4 border-white pl-8">
              <h4 className="text-2xl font-white text-white mb-4">LINKEDIN</h4>
              <a
                href="https://www.linkedin.com/in/ruchira-p-patil/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl text-white font-medium hover:underline"
              >
                linkedin.com/in/ruchira-p-patil
              </a>
            </div>

            <div className="border-l-4 border-white pl-8">
              <h4 className="text-2xl font-white text-white mb-4">GITHUB</h4>
              <a
                href="https://github.com/PatilRucha"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl text-white font-medium hover:underline"
              >
                https://github.com/PatilRucha
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-20 pt-12 border-t-4 border-white">
          <p className="text-white font-bold text-lg">
            © 2025 RUCHIRA PATIL • BUILT WITH REACT & TAILWIND CSS
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
