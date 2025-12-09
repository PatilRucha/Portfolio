const About = () => {
  return (
    <section id="about" className="py-20 bg-black">
      <div className="max-w-6xl mx-auto px-4">
        {/* Title */}
        <div className="mb-16">
          <h2 className="text-6xl md:text-7xl font-black text-white mb-8">
            ABOUT ME
          </h2>
          <div className="w-32 h-2 bg-gradient-to-r from-yellow-400 via-blue-600 to-red-600"></div>
        </div>
        {/* STORY SECTION */}
        <div className="max-w-5xl mx-auto">
          <div className="border-4 border-white p-10 md:p-16">

            <h3 className="text-5xl font-bold text-white mb-10 text-center">
              Engineering Tools that{" "}
              <span className="bg-gradient-to-r from-yellow-300 via-pink-400 to-red-500 bg-clip-text text-transparent">
                Support People
              </span>
            </h3>

            <p className="text-justify text-white leading-loose text-lg">
              Hi, I'm Ruchira Patil a developer who’s always been curious about how
              things work. I started by repairing small devices in my dad’s electronics
              shop, and that hands-on problem-solving mindset eventually grew into a
              passion for software and intelligent systems.
            </p>

            <br />

            <p className="text-justify text-white leading-loose text-lg">
              Today, I enjoy turning complex ideas into clear, functional, and
              user-friendly experiences. I work across software, ML, and product thinking
              to create systems that work smarter and deliver real value. My approach is
              simple: build responsibly, improve continuously, and never stop learning.
            </p>

          </div>
        </div>
        <br /><br />


        {/* MAIN GRID – 3 Columns */}
        <div className="grid lg:grid-cols-3 gap-16 mb-20">

          {/* COLUMN 1 — EDUCATION + LOCATION */}
          <div className="space-y-10">

            {/* Education */}
            <div className="border-l-4 border-white pl-6">
              <h3 className="text-2xl font-bold text-white mb-4">EDUCATION</h3>

              <p className="text-white font-medium mb-2">
                Binghamton University, State University of New York
              </p>
              <p className="text-gray-300 mb-1">M.S. in Computer Science</p>
              <p className="text-gray-400 mb-1">Expected Graduation: May 2026</p>

              <p className="text-white font-medium mt-4 mb-2">
                University of Mumbai, India
              </p>
              <p className="text-gray-300 mb-1">
                B.Tech in Artificial Intelligence & Data Science
              </p>
              <p className="text-gray-400">GPA: 3.87</p>
            </div>

            {/* Location */}
            <div className="border-l-4 border-white pl-6">
              <h3 className="text-2xl font-bold text-white mb-4">LOCATION</h3>

              <p className="text-white font-medium">Binghamton, NY</p>
              <p className="text-gray-300">Originally from India</p>
              <p className="text-gray-400">Authorized to work in the U.S.</p>
            </div>

          </div>

          {/* COLUMN 2 — AREAS OF WORK + TOOLS */}
          <div className="space-y-10">

            {/* Areas of Work */}
            <div className="border-l-4 border-white pl-6">
              <h3 className="text-2xl font-bold text-white mb-4">AREAS OF WORK</h3>

              <ul className="text-white space-y-2">
                <li>Multimodal Machine Learning</li>
                <li>Computer Vision & Annotation Pipelines</li>
                <li>Scalable Data Systems</li>
                <li>ML Research & Model Development</li>
              </ul>
            </div>

            {/* Tools */}
            <div className="border-l-4 border-white pl-6">
              <h3 className="text-2xl font-bold text-white mb-4">TOOLS I USE</h3>

              <ul className="text-white space-y-2">
                <li>Git & GitHub</li>
                <li>Jupyter Notebook</li>
                <li>VS Code</li>
                <li>Linux Development</li>
              </ul>
            </div>

          </div>

          {/* COLUMN 3 — SKILLS */}
          <div className="space-y-10">

            <div className="border-l-4 border-white pl-6">
              <h3 className="text-2xl font-bold text-white mb-4">SKILLS</h3>

              {/* Core Expertise */}
              <p className="text-white font-medium mb-2">Core Expertise</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-red-600 text-white font-medium">Python</span>
                <span className="px-3 py-1 bg-blue-600 text-white font-medium">Machine Learning</span>
                <span className="px-3 py-1 bg-yellow-400 text-black font-medium">Data Engineering</span>
                <span className="px-3 py-1 bg-purple-600 text-white font-medium">Computer Vision</span>
                <span className="px-3 py-1 bg-orange-600 text-white font-medium">NLP</span>
                <span className="px-3 py-1 bg-indigo-600 text-white font-medium">LLMs</span>
                <span className="px-3 py-1 bg-pink-600 text-white font-medium">SQL</span>
                <span className="px-3 py-1 bg-green-600 text-white font-medium">Cloud (AWS / GCP)</span>
              </div>

              {/* Frameworks */}
              <p className="text-white font-medium mb-2">Frameworks & Tools</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 border-2 border-white text-white font-medium">PyTorch</span>
                <span className="px-3 py-1 border-2 border-white text-white font-medium">TensorFlow</span>
                <span className="px-3 py-1 border-2 border-white text-white font-medium">OpenCV</span>
                <span className="px-3 py-1 border-2 border-white text-white font-medium">Hugging Face</span>
                <span className="px-3 py-1 border-2 border-white text-white font-medium">FastAPI</span>
                <span className="px-3 py-1 border-2 border-white text-white font-medium">Flask</span>
                <span className="px-3 py-1 border-2 border-white text-white font-medium">Docker</span>
              </div>
            </div>

          </div>

        </div>

        

      </div>
    </section>
  );
};

export default About;
