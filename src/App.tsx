import { useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Menu, X, Github, Mail, ExternalLink, ChevronDown } from 'lucide-react';

// --- DATA PROJECTS (Silakan edit di sini) ---
const projects = [
  {
    title: "Arduino L2C Display",
    desc: "Sebuah Project kecil untuk wiring program dengan integrasi hardware Arduino dan Display LCD.",
    img: "https://placehold.co/600x400/1e293b/38bdf8?text=Arduino+Project", 
    link: "https://tinkercad.com"
  },
  {
    title: "Logic Gate Visualizer",
    desc: "Aplikasi web berbasis API untuk memvisualisasikan cara kerja logic gate signal secara interaktif.",
    img: "https://placehold.co/600x400/1e293b/38bdf8?text=Logic+Gate",
    link: "https://gyozalion.github.io/simulation/"
  },
  {
    title: "Ultrasonic Range Finder",
    desc: "Sistem pendeteksi jarak menggunakan sensor ultrasonik dan ditampilkan pada layar LCD.",
    img: "https://placehold.co/600x400/1e293b/38bdf8?text=Ultrasonic",
    link: "https://www.tinkercad.com"
  }
];

const skills = [
  "Mechanical Engineering", "Arduino/ESP32", "Web Development", "UI/UX Design", "TypeScript", "React", "Tailwind CSS"
];

// --- SUB-COMPONENTS ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuItems = [
    { name: "About Me", href: "#about" },
    { name: "My Projects", href: "#projects" },
    { name: "My Skills", href: "#skills" },
    { name: "Contact Me", href: "#contact" },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center mix-blend-difference text-white">
        <div className="font-bold text-xl tracking-tighter">ANTONI.</div>
        <button onClick={() => setIsOpen(true)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <Menu size={28} />
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="fixed inset-0 z-[60] bg-slate-900/95 backdrop-blur-xl flex flex-col items-center justify-center"
          >
            <button onClick={() => setIsOpen(false)} className="absolute top-6 right-6 p-2 text-white hover:text-sky-400">
              <X size={32} />
            </button>
            <div className="flex flex-col gap-8 text-center">
              {menuItems.map((item, idx) => (
                <motion.a
                  key={idx}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="text-3xl font-bold text-slate-200 hover:text-sky-400 transition-colors"
                >
                  {item.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section id="about" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-slate-900/70 z-10" />
        <iframe 
          className="w-full h-full object-cover scale-150 pointer-events-none"
          src="https://www.youtube.com/embed/lxRwEPvL-mQ?autoplay=1&mute=1&controls=0&loop=1&playlist=lxRwEPvL-mQ&playsinline=1" 
          allow="autoplay; encrypted-media" 
          title="Background Video"
        />
      </div>

      <motion.div style={{ y }} className="relative z-20 text-center px-4">
        <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }}>
          <img src="https://placehold.co/150x150/1e293b/38bdf8?text=A" alt="Profile" className="w-32 h-32 rounded-full border-4 border-sky-400 mx-auto mb-6 shadow-[0_0_30px_rgba(56,189,248,0.5)]" />
        </motion.div>
        <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="text-5xl md:text-7xl font-bold text-white mb-4">
          Antoni
        </motion.h1>
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="inline-block px-4 py-1 rounded-full bg-sky-500/20 text-sky-400 font-semibold mb-6 border border-sky-500/30">
          Web Developer & Engineer
        </motion.div>
        <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="text-slate-300 max-w-lg mx-auto leading-relaxed mb-8">
          Halo! Saya adalah seorang mechanical engineer yang juga memiliki passion mendalam di dunia digital, Web Development, dan UI/UX.
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 1 }} className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-400">
          <ChevronDown />
        </motion.div>
      </motion.div>
    </section>
  );
};

// --- MAIN APP COMPONENT ---

function App() {
  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 selection:bg-sky-500/30 font-sans">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle,rgba(56,189,248,0.15)_0%,transparent_50%)] animate-pulse" style={{ animationDuration: '8s' }} />
      </div>

      <Navbar />
      <Hero />

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-20 space-y-32">
        
        {/* PROJECTS */}
        <section id="projects">
          <motion.h2 initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="text-3xl font-bold mb-12 flex items-center gap-4">
            <span className="text-sky-400">01.</span> Projek Terbaru
            <span className="h-px bg-slate-700 flex-grow max-w-[200px]"></span>
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group bg-slate-800/50 backdrop-blur-md border border-white/5 rounded-xl overflow-hidden hover:border-sky-500/50 transition-all duration-300 shadow-lg hover:shadow-sky-500/10"
              >
                <div className="h-48 overflow-hidden relative">
                  <div className="absolute inset-0 bg-sky-500/20 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                  <img src={project.img} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-sky-400 transition-colors">{project.title}</h3>
                  <p className="text-slate-400 text-sm mb-6 line-clamp-3">{project.desc}</p>
                  <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-sky-400 hover:underline">
                    Lihat Projek <ExternalLink size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <motion.h2 initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="text-3xl font-bold mb-12 flex items-center gap-4">
            <span className="text-sky-400">02.</span> Keahlian
            <span className="h-px bg-slate-700 flex-grow max-w-[200px]"></span>
          </motion.h2>
          <div className="flex flex-wrap gap-4">
            {skills.map((skill, idx) => (
              <motion.span key={idx} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.05 }} className="px-4 py-2 bg-slate-800 rounded-lg text-slate-300 border border-slate-700 hover:border-sky-500 hover:text-sky-400 transition-colors cursor-default">
                {skill}
              </motion.span>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="text-center py-20">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <p className="text-sky-400 font-mono mb-4">03. What's Next?</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Hubungi Saya</h2>
            <p className="text-slate-400 max-w-lg mx-auto mb-10">
              Apakah Anda memiliki pertanyaan atau hanya ingin menyapa, kotak masuk saya selalu terbuka!
            </p>
            <div className="flex justify-center gap-6">
              <a href="mailto:antoniuspbm@gmail.com" className="bg-sky-500 text-slate-900 px-8 py-3 rounded-full font-bold hover:bg-sky-400 transition-all hover:scale-105 shadow-[0_0_20px_rgba(56,189,248,0.4)] flex items-center gap-2">
                <Mail size={18} /> Kirim Email
              </a>
              <a href="#" className="border border-slate-600 px-6 py-3 rounded-full font-bold hover:border-sky-400 hover:text-sky-400 transition-all flex items-center gap-2">
                <Github size={18} /> Github
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="text-center py-8 text-slate-600 text-sm">
        <p>&copy; 2025 Gyoza Lion. Dibuat dengan React & Tailwind.</p>
      </footer>
    </div>
  );
}

export default App;