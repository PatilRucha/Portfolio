const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">

        {/* Title */}
        <div className="mb-16">
          <h2 className="text-6xl md:text-7xl font-black text-black mb-8">
            EXPERIENCE
          </h2>
          <div className="w-32 h-2 bg-gradient-to-r from-yellow-400 via-blue-600 to-red-600"></div>
        </div>

        <div className="space-y-16">

          {/* Research Assistant */}
          <div className="border border-black p-8 rounded-md bg-white shadow-md">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold text-black">Research Assistant</h3>
                <p className="text-gray-700 font-medium">Binghamton University</p>
                <p className="text-gray-500 text-sm mb-4">May 2025 – Present | Binghamton, NY</p>
              </div>

              <span className="px-3 py-1 bg-purple-600 text-white text-sm rounded">
                RESEARCH
              </span>
            </div>

            <p className="text-gray-700 mb-6">
              Working on multimodal ML systems integrating text, audio, and video to analyze political podcast data and build
              automated annotation pipelines.
            </p>

            <h4 className="text-black font-semibold mb-2">KEY ACHIEVEMENTS</h4>
            <ul className="text-gray-700 space-y-2">
              <li>• Built utterance segmentation & clip-generation pipeline (80% faster dataset creation).</li>
              <li>• Developed OpenCV-based face detection & annotation system for large-scale frame labeling.</li>
              <li>• Co-architected <i>podcastdb</i>, improving processing throughput by ~40%.</li>
            </ul>
          </div>

          {/* React Intern */}
          <div className="border border-black p-8 rounded-md bg-white shadow-md">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold text-black">React Frontend Developer Intern</h3>
                <p className="text-gray-700 font-medium">Image Online Private Limited</p>
                <p className="text-gray-500 text-sm mb-4">Dec 2022 – Jan 2023 | Remote, India</p>
              </div>

              <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded">
                SOFTWARE DEVELOPMENT
              </span>
            </div>

            <p className="text-gray-700 mb-6">
              Built interactive mobile UI experiences and optimized state management for a real-time weather forecasting app
              using React Native + Expo.
            </p>

            <h4 className="text-black font-semibold mb-2">KEY ACHIEVEMENTS</h4>
            <ul className="text-gray-700 space-y-2">
              <li>• Implemented Redux state flows reducing API calls by 45%.</li>
              <li>• Improved UI responsiveness & animation performance, boosting engagement by 60%.</li>
            </ul>
          </div>

          {/* Machine Learning Intern */}
          <div className="border border-black p-8 rounded-md bg-white shadow-md">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold text-black">Machine Learning Intern</h3>
                <p className="text-gray-700 font-medium">Pie Infocomm Private Limited</p>
                <p className="text-gray-500 text-sm mb-4">Aug 2022 – Oct 2022 | Remote, India</p>
              </div>

              <span className="px-3 py-1 bg-green-600 text-white text-sm rounded">
                ML INTERN
              </span>
            </div>

            <p className="text-gray-700 mb-6">
              Focused on predictive modeling, data preprocessing, and automating ML workflows for real-estate price analysis.
            </p>

            <h4 className="text-black font-semibold mb-2">KEY ACHIEVEMENTS</h4>
            <ul className="text-gray-700 space-y-2">
              <li>• Designed ML pipeline to process 20K+ property records using Pandas & NumPy.</li>
              <li>• Automated data cleaning workflows reducing manual effort by 50%.</li>
            </ul>
          </div>

          {/* ISTE Leadership */}
          <div className="border border-black p-8 rounded-md bg-white shadow-md">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold text-black">
                  Chairperson – Indian Society for Technical Education (ISTE)
                </h3>
                <p className="text-gray-700 font-medium">KJSIT, Mumbai</p>
                <p className="text-gray-500 text-sm mb-4">Aug 2022 – Aug 2023 | Mumbai, India</p>
              </div>

              <span className="px-3 py-1 bg-yellow-500 text-black text-sm rounded">
                LEADERSHIP
              </span>
            </div>

            <p className="text-gray-700 mb-6">
              Led a 40+ member student committee, organizing large-scale technical events and driving student engagement.
            </p>

            <h4 className="text-black font-semibold mb-2">KEY ACHIEVEMENTS</h4>
            <ul className="text-gray-700 space-y-2">
              <li>• Organized 8+ major technical events attended by 100+ students.</li>
              <li>• Secured sponsorships and managed team recruitment & event operations.</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
