const Publications = () => {
  return (
    <section id="publications" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">

        {/* Title */}
        <div className="mb-16">
          <h2 className="text-6xl md:text-7xl font-black text-black mb-8">
            PUBLICATIONS
          </h2>
          <div className="w-32 h-2 bg-gradient-to-r from-yellow-400 via-blue-600 to-red-600"></div>
        </div>

        <div className="space-y-10">

          {/* Paper 1 */}
          <div className="border border-black p-8 rounded-md bg-white shadow-md">
            <a
              href="https://ieeexplore.ieee.org/document/10319615" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl font-bold text-blue-700 hover:underline"
            >
              Synergy of Artificial Intelligence and Music
            </a>

            <p className="text-gray-600 italic mt-2">
              6th International Conference on Advances in Science and Technology (ICAST), 2023.
            </p>

            <p className="text-gray-700 mt-2">
              Ruchira Patil, et al.
            </p>
          </div>

          {/* Paper 2 */}
          <div className="border border-black p-8 rounded-md bg-white shadow-md">
            <a
              href="https://ieeexplore.ieee.org/document/10320101"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl font-bold text-blue-700 hover:underline"
            >
              PARICHAI — Personal Aadhaar Referenced Identification of Missing Children & Alzheimer Patients
            </a>

            <p className="text-gray-600 italic mt-2">
              ICAST Conference, 2023.
            </p>

            <p className="text-gray-700 mt-2">
              Ruchira Patil, et al.
            </p>
          </div>

          {/* Paper 3 */}
          <div className="border border-black p-8 rounded-md bg-white shadow-md">
            <a
              href="https://www.ijcsmc.com/docs/papers/May2024/V13I520247.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl font-bold text-blue-700 hover:underline"
            >
              AcciSense — Real-Time Accident Detection & Emergency Response System
            </a>

            <p className="text-gray-600 italic mt-2">
              IJCSMC, Vol 13, Issue 5, 2024.
            </p>

            <p className="text-gray-700 mt-2">
              Ruchira Patil, et al.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Publications;
