import { useState } from "react";

// ACCISENSE IMAGES
import Acci1 from "../assets/p11.png";
import Acci2 from "../assets/p12.png";
import Acci3 from "../assets/p13.png";

// PARICHAI IMAGES
import Pari1 from "../assets/p21.png";
import Pari2 from "../assets/p22.png";
import Pari3 from "../assets/p23.png";
import Pari4 from "../assets/p24.png";
import Pari5 from "../assets/p25.png";
import Pari6 from "../assets/p26.png";
import Pari7 from "../assets/p27.png";

const acciImages = [Acci1, Acci2, Acci3];
const pariImages = [Pari1, Pari2, Pari3, Pari4, Pari5, Pari6, Pari7];

/* -------------------------------------------------------------
   IMAGE SLIDER (Full-screen lightbox)
-------------------------------------------------------------- */
const ImageSlider = ({ images }: { images: string[] }) => {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);

  const next = () => setIndex((prev) => (prev + 1) % images.length);
  const prev = () => setIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <>
      {/* SMALL PROJECT CARD IMAGE */}
      <img
        src={images[0]}
        className="w-full h-64 object-cover grayscale hover:grayscale-0 cursor-pointer transition-all"
        onClick={() => setOpen(true)}
      />

      {/* FULL SCREEN MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">

          {/* Close */}
          <button
            onClick={() => setOpen(false)}
            className="absolute top-6 right-6 text-white text-4xl font-bold"
          >
            ✕
          </button>

          {/* Left arrow */}
          <button
            onClick={prev}
            className="absolute left-6 text-white text-5xl p-4 bg-black/40 hover:bg-black/70 rounded-full"
          >
            ❮
          </button>

          {/* Main Image */}
          <img
            src={images[index]}
            className="max-w-5xl max-h-[90vh] object-contain rounded-lg shadow-xl transition-all"
          />

          {/* Right arrow */}
          <button
            onClick={next}
            className="absolute right-6 text-white text-5xl p-4 bg-black/40 hover:bg-black/70 rounded-full"
          >
            ❯
          </button>

        </div>
      )}
    </>
  );
};

/* -------------------------------------------------------------
   PROJECTS SECTION
-------------------------------------------------------------- */
const Projects = () => {
  const projects = [
    {
      title: "AcciSense – Real-Time Accident Detection & Emergency Response",
      category: "Computer Vision, IoT & Emergency Systems",
      description:
        "Developed a real-time accident detection & emergency response system using YOLOv7 to automate alerts and ambulance dispatch.",
      images: acciImages,
      highlights: [
        "Built YOLOv7 accident detection with bounding box tuning.",
        "Automated hospital alert + ambulance dispatch workflow.",
        "Developed hospital registration UI using Google Maps API.",
        "Integrated MySQL + SQLite for reliable incident management."
      ],
      technologies: ["YOLOv7", "PyTorch", "JavaScript", "MySQL", "SQLite"],
    },

    {
      title: "PARICHAI – Biometric Identification for Missing Children",
      category: "Biometrics, PCA/KNN, Government Application",
      description:
        "Built a biometric identification system using PCA + KNN to help identify missing children & Alzheimer patients.",
      images: pariImages,
      highlights: [
        "Implemented PCA + KNN fingerprint recognition pipeline.",
        "Developed an Android app for biometric capture.",
        "Integrated Aadhaar-linked API with secure masking.",
        "Helped reunite missing children with verified identity data."
      ],
      technologies: ["PCA", "KNN", "Android", "Biometrics", "Machine Learning"],
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">

        {/* Title */}
        <div className="mb-16">
          <h2 className="text-6xl md:text-7xl font-black text-black mb-8">
            PROJECTS
          </h2>
          <div className="w-32 h-2 bg-gradient-to-r from-red-600 via-yellow-400 to-blue-600"></div>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-2 gap-12">
          {projects.map((proj, index) => (
            <div key={index} className="border border-black bg-white rounded-lg shadow-md">
              
              <ImageSlider images={proj.images} />

              <div className="p-8">
                <span className="px-4 py-1 bg-black text-white text-xs font-bold uppercase">
                  {proj.category}
                </span>

                <h3 className="text-3xl font-black text-black mt-4 mb-4">
                  {proj.title}
                </h3>

                <p className="text-lg text-gray-800 mb-6 leading-relaxed">
                  {proj.description}
                </p>

                <h4 className="text-xl font-black text-black mb-3">KEY HIGHLIGHTS</h4>
                <ul className="space-y-2 mb-8">
                  {proj.highlights.map((item, i) => (
                    <li key={i} className="flex gap-4">
                      <div className="w-3 h-3 bg-black mt-2"></div>
                      <span className="text-gray-800">{item}</span>
                    </li>
                  ))}
                </ul>

                <h4 className="text-xl font-black text-black mb-3">TECHNOLOGIES</h4>
                <div className="flex flex-wrap gap-3">
                  {proj.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 border border-black text-black font-bold text-sm uppercase"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
