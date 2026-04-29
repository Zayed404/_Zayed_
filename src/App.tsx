import { useState, useEffect, useRef, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Lock, 
  Terminal, 
  Cpu, 
  Github, 
  Linkedin, 
  Facebook, 
  ExternalLink, 
  AlertTriangle, 
  Menu, 
  X,
  Zap,
  Feather,
  MessageSquare,
  ChevronRight,
  Database,
  Code,
  Briefcase,
  Mail,
  Volume2,
  VolumeX,
  Upload,
  Camera,
  ArrowUp
} from 'lucide-react';

// --- Components ---

const MatrixBackground = () => {
  const [columns, setColumns] = useState<number[]>([]);

  useEffect(() => {
    const cols = Math.floor(window.innerWidth / 30);
    setColumns(Array.from({ length: cols }, (_, i) => i));
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {columns.map((col) => (
        <div
          key={col}
          className="matrix-column text-matrix"
          style={{
            left: `${col * 30}px`,
            animationDuration: `${Math.random() * 10 + 5}s`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        >
          {Array.from({ length: 20 }, () => 
            String.fromCharCode(0x30A0 + Math.random() * 96)
          ).join('')}
        </div>
      ))}
    </div>
  );
};

const Typewriter = ({ text, delay = 50, onComplete }: { text: string, delay?: number, onComplete?: () => void }) => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setCurrentText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, delay);
      return () => clearTimeout(timeout);
    } else if (onComplete) {
      onComplete();
    }
  }, [currentIndex, delay, text, onComplete]);

  return <span>{currentText}</span>;
};

const BootSequence = ({ onFinish }: { onFinish: () => void }) => {
  const [step, setStep] = useState(0); 
  const [audioEnabled, setAudioEnabled] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const steps = [
    "BOOTING SYSTEM...",
    "LOADING KERNEL MODULES...",
    "INITIALIZING NETWORK PROTOCOLS...",
    "ESTABLISHING SECURE CONNECTION...",
    "CONNECTION ESTABLISHED SUCCESSFULLY.",
    "WELCOME, USER: ZAYED_404"
  ];

  const playSound = (url: string) => {
    if (!audioEnabled) return;
    const audio = new Audio(url);
    audio.volume = 0.2;
    audio.play().catch(() => {}); // Ignore autoplay blocks
  };

  useEffect(() => {
    if (step >= 0 && step < steps.length) {
      const timer = setTimeout(() => setStep(s => s + 1), 800);
      return () => clearTimeout(timer);
    } else if (step === steps.length) {
      setTimeout(onFinish, 1500);
    }
  }, [step, onFinish, steps.length, audioEnabled]);

  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col items-center justify-center p-4 font-mono crt-overlay">
      <div className="w-full max-w-md">
        <div className="mb-4 flex justify-between items-center text-matrix">
          <div className="flex items-center gap-2">
            <Terminal size={20} />
            <span className="text-xs uppercase tracking-widest">System Boot v4.0.4</span>
          </div>
          <button onClick={() => setAudioEnabled(!audioEnabled)} className="opacity-50 hover:opacity-100">
            {audioEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
        </div>
        <div className="space-y-2 min-h-[200px]">
          {steps.slice(0, step + 1).map((s, i) => (
            <div key={i} className="text-sm md:text-base">
              <span className="text-matrix mr-2">{">"}</span>
              <Typewriter text={s} delay={20} />
            </div>
          ))}
        </div>
        <div className="mt-8 h-1 bg-matrix/20 w-full overflow-hidden">
          <motion.div 
            className="h-full bg-matrix"
            initial={{ width: 0 }}
            animate={{ width: `${(step / steps.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};

const SectionHeader = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="mb-12">
    <div className="flex items-center gap-3 mb-2">
      <div className="h-px flex-1 bg-matrix/30" />
      <h2 className="text-2xl md:text-4xl font-bold tracking-tighter uppercase text-matrix glitch-hover">
        {title}
      </h2>
      <div className="h-px flex-1 bg-matrix/30" />
    </div>
    {subtitle && (
      <p className="text-center text-matrix/60 text-xs uppercase tracking-[0.3em]">
        {subtitle}
      </p>
    )}
  </div>
);

// --- Main App ---

export default function App() {
  const [isBooting, setIsBooting] = useState(true);
  const [cpuLoad, setCpuLoad] = useState(42);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isStealthMode, setIsStealthMode] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuLoad(Math.floor(Math.random() * 40) + 20);
    }, 2000);

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      clearInterval(interval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogoClick = () => {
    window.location.reload();
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const resetForm = () => {
    setFormSubmitted(false);
  };

  if (isBooting) {
    return <BootSequence onFinish={() => setIsBooting(false)} />;
  }

  return (
    <div className={`min-h-screen selection:bg-matrix selection:text-black crt-overlay ${isStealthMode ? 'grayscale contrast-125' : ''}`}>
      <MatrixBackground />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-matrix/20 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={handleLogoClick}>
            <Shield className="text-matrix group-hover:animate-pulse" size={24} />
            <span className="font-bold text-xl tracking-tighter text-matrix">ZAYED_SEC</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['ABOUT', 'SKILLS', 'EXPERIENCE', 'PROJECTS', 'CONTACT'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-xs font-medium tracking-widest text-matrix/70 hover:text-matrix transition-colors"
              >
                {item}
              </a>
            ))}
            <button 
              onClick={() => setIsStealthMode(!isStealthMode)}
              className="p-2 border border-matrix/30 rounded hover:bg-matrix/10 transition-colors"
              title="Toggle Stealth Mode"
            >
              <Zap size={16} className={isStealthMode ? 'text-matrix' : 'text-matrix/50'} />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-matrix" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {['ABOUT', 'SKILLS', 'EXPERIENCE', 'PROJECTS', 'CONTACT'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-bold tracking-widest text-matrix border-b border-matrix/10 pb-4"
                >
                  {item}
                </a>
              ))}
              <button 
                onClick={() => setIsStealthMode(!isStealthMode)}
                className="flex items-center gap-3 text-matrix/70 mt-4"
              >
                <Zap size={20} />
                <span>STEALTH MODE: {isStealthMode ? 'ON' : 'OFF'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10 pt-24 pb-20 px-6 max-w-7xl mx-auto">
        
        {/* Hero Section */}
        <section id="hero" className="min-h-[80vh] flex flex-col justify-center items-center text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative mb-8 group"
          >
            <div className="absolute -inset-4 border border-matrix/20 animate-spin-slow rounded-full pointer-events-none" />
            <div 
              className="w-32 h-32 md:w-48 md:h-48 rounded-full border-2 border-matrix p-2 overflow-hidden bg-black relative"
            >
              <img 
                src="/src/download.jpg" 
                alt="Zubayer Ali Zayed" 
                className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-black border border-matrix p-2 flicker">
              <AlertTriangle size={20} className="text-danger" />
            </div>
          </motion.div>

          <h1 className="text-4xl md:text-7xl font-bold mb-4 tracking-tighter uppercase">
            <Typewriter text="Zubayer Ali Zayed" delay={100} />
          </h1>
          
          <div className="flex flex-wrap justify-center gap-4 text-matrix/80 text-sm md:text-lg mb-8 max-w-2xl">
            <span className="flex items-center gap-2 border border-matrix/30 px-3 py-1 rounded">
              <Code size={16} /> Digital Forensics
            </span>
            <span className="flex items-center gap-2 border border-matrix/30 px-3 py-1 rounded">
              <Terminal size={16} /> Web Developer
            </span>
            <span className="flex items-center gap-2 border border-matrix/30 px-3 py-1 rounded">
              <Briefcase size={16} /> Business Owner
            </span>
          </div>

          <p className="text-matrix/60 max-w-xl mb-12 leading-relaxed">
            Specializing in cybersecurity, digital forensics, and high-performance web applications. 
            Based in Dhaka, Bangladesh. Exploring the intersection of technology and entrepreneurship.
          </p>

          <div className="flex gap-6">
            <a href="#contact" className="bg-matrix text-black px-8 py-3 font-bold uppercase tracking-widest hover:bg-white transition-colors">
              Initialize Contact
            </a>
            <a href="#projects" className="border border-matrix text-matrix px-8 py-3 font-bold uppercase tracking-widest hover:bg-matrix/10 transition-colors">
              View Database
            </a>
          </div>
        </section>

        {/* About Section (Terminal Style) */}
        <section id="about" className="mb-32">
          <SectionHeader title="Database / About" subtitle="Accessing Personnel Records..." />
          <div className="bg-black border border-matrix/30 rounded-lg overflow-hidden shadow-[0_0_30px_rgba(0,255,65,0.1)]">
            <div className="bg-matrix/10 px-4 py-2 border-b border-matrix/30 flex justify-between items-center">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-danger/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-matrix/50" />
              </div>
              <span className="text-[10px] tracking-widest opacity-50">TERMINAL_V1.0</span>
            </div>
            <div className="p-6 font-mono text-sm md:text-base space-y-4">
              <div className="flex gap-2">
                <span className="text-matrix">zayed@system:~$</span>
                <span className="text-white">whoami</span>
              </div>
              <div className="text-matrix/80 leading-relaxed">
                <p>
                  I am MD. ZUBAYER ZAYED, an aspiring developer and ethical hacker with a deep-rooted passion for 
                  securing the digital landscape. My journey began with a curiosity about how systems work, 
                  which evolved into a professional pursuit of digital forensics and web development.
                </p>
                <p className="mt-4">
                  As a business owner, I bridge the gap between technical excellence and entrepreneurial vision. 
                  My interests span from robotics and programming to gaming and cybersecurity research.
                </p>
              </div>
              <div className="flex gap-2">
                <span className="text-matrix">zayed@system:~$</span>
                <span className="text-white">ls -la /interests</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-matrix/60 text-xs">
                <span>drwxr-xr-x technology</span>
                <span>drwxr-xr-x entrepreneurship</span>
                <span>drwxr-xr-x programming</span>
                <span>drwxr-xr-x forensics</span>
                <span>drwxr-xr-x robotics</span>
                <span>drwxr-xr-x gaming</span>
              </div>
              <div className="flex gap-2 animate-pulse">
                <span className="text-matrix">zayed@system:~$</span>
                <span className="w-2 h-5 bg-matrix" />
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="mb-32">
          <SectionHeader title="Directory / Skills" subtitle="System Capabilities Audit" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Web Development', level: 90, icon: <Code size={20} />, details: 'React, Next.js, Tailwind' },
              { name: 'Digital Forensics', level: 85, icon: <Shield size={20} />, details: 'EnCase, Autopsy, FTK' },
              { name: 'Python / Django', level: 80, icon: <Terminal size={20} />, details: 'Backend, Automation' },
              { name: 'Cybersecurity', level: 88, icon: <Lock size={20} />, details: 'PenTesting, Network Sec' },
            ].map((skill, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="p-6 border border-matrix/20 bg-matrix/5 group hover:border-matrix/50 transition-all"
              >
                <div className="flex items-center gap-3 mb-4 text-matrix">
                  {skill.icon}
                  <h3 className="font-bold uppercase tracking-wider">{skill.name}</h3>
                </div>
                <div className="h-1 bg-matrix/10 w-full mb-4">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    className="h-full bg-matrix"
                  />
                </div>
                <p className="text-[10px] text-matrix/50 uppercase tracking-widest">{skill.details}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience & Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-32">
          <section id="experience">
            <SectionHeader title="Experience" />
            <div className="space-y-8">
              {[
                { role: 'Business Owner', company: 'ZAYED_SEC Solutions', period: '2024 - Present', desc: 'Leading a team focused on cybersecurity consulting and digital forensics services.' },
                { role: 'Web Developer', company: 'Freelance / Contract', period: '2022 - 2024', desc: 'Developed secure, responsive web applications for various international clients.' },
              ].map((exp, i) => (
                <div key={i} className="relative pl-8 border-l border-matrix/30">
                  <div className="absolute left-[-5px] top-0 w-2 h-2 bg-matrix rounded-full" />
                  <h3 className="text-lg font-bold text-matrix uppercase">{exp.role}</h3>
                  <p className="text-xs text-matrix/60 mb-2">{exp.company} | {exp.period}</p>
                  <p className="text-sm text-matrix/80">{exp.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="projects">
            <SectionHeader title="Projects" />
            <div className="space-y-6">
              {[
                { name: 'Forensic Toolkit v2', type: 'Tool', desc: 'Automated data extraction script for mobile forensics.' },
                { name: 'SecureGate CMS', type: 'Web', desc: 'A content management system with built-in SQLi protection.' },
              ].map((proj, i) => (
                <div key={i} className="p-4 border border-matrix/20 hover:bg-matrix/5 transition-colors group cursor-pointer">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-matrix uppercase">{proj.name}</h3>
                    <span className="text-[10px] border border-matrix/30 px-2 py-0.5 rounded text-matrix/60">{proj.type}</span>
                  </div>
                  <p className="text-sm text-matrix/70 mb-4">{proj.desc}</p>
                  <div className="flex gap-4">
                    <Github size={16} className="text-matrix/40 group-hover:text-matrix transition-colors" />
                    <ExternalLink size={16} className="text-matrix/40 group-hover:text-matrix transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Access Links */}
        <section id="contact" className="mb-32">
          <SectionHeader title="Access Links" subtitle="External Node Connections" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a 
              href="https://github.com/Zayed404" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-between p-6 border border-matrix/20 hover:bg-matrix/10 transition-all group"
            >
              <div className="flex items-center gap-4">
                <Github size={32} className="text-matrix" />
                <div>
                  <h4 className="font-bold uppercase tracking-widest">GitHub</h4>
                  <p className="text-[10px] text-matrix/50">/Zayed404</p>
                </div>
              </div>
              <ChevronRight className="text-matrix/30 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="https://www.linkedin.com/in/zubayerzayed404" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-between p-6 border border-matrix/20 hover:bg-matrix/10 transition-all group"
            >
              <div className="flex items-center gap-4">
                <Linkedin size={32} className="text-matrix" />
                <div>
                  <h4 className="font-bold uppercase tracking-widest">LinkedIn</h4>
                  <p className="text-[10px] text-matrix/50">/zubayerzayed404</p>
                </div>
              </div>
              <ChevronRight className="text-matrix/30 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="https://www.facebook.com/zubayerali.zayed.1" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-6 border border-matrix/20 hover:bg-matrix/10 transition-all group"
            >
              <div className="flex items-center gap-4">
                <Facebook size={32} className="text-matrix" />
                <div>
                  <h4 className="font-bold uppercase tracking-widest">Facebook</h4>
                  <p className="text-[10px] text-matrix/50">/zubayerali.zayed.1</p>
                </div>
              </div>
              <ChevronRight className="text-matrix/30 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Contact Form Simulation */}
          <div className="mt-12 max-w-2xl mx-auto p-8 border border-matrix/20 bg-black/50 backdrop-blur-sm relative overflow-hidden">
            <div className="flex items-center gap-2 mb-8 text-matrix">
              <Mail size={20} />
              <h3 className="font-bold uppercase tracking-widest">Send Encrypted Message</h3>
            </div>
            
            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleFormSubmit} 
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-matrix/50">Origin_ID</label>
                      <input required type="text" className="w-full bg-black border border-matrix/30 p-3 text-matrix focus:border-matrix outline-none transition-colors" placeholder="NAME" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-matrix/50">Return_Path</label>
                      <input required type="email" className="w-full bg-black border border-matrix/30 p-3 text-matrix focus:border-matrix outline-none transition-colors" placeholder="EMAIL" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-matrix/50">Payload_Data</label>
                    <textarea required rows={4} className="w-full bg-black border border-matrix/30 p-3 text-matrix focus:border-matrix outline-none transition-colors" placeholder="MESSAGE" />
                  </div>
                  <button className="w-full bg-matrix/10 border border-matrix text-matrix py-4 font-bold uppercase tracking-[0.3em] hover:bg-matrix hover:text-black transition-all">
                    Transmit Data
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-12 text-center space-y-6"
                >
                  <div className="text-matrix font-mono">
                    <p className="mb-2">{">"} transmission received</p>
                    <p className="text-matrix/80">Thanks, Agent. We will reach out to you soon.</p>
                  </div>
                  <button 
                    onClick={resetForm}
                    className="border border-matrix text-matrix px-8 py-3 font-bold uppercase tracking-widest hover:bg-matrix/10 transition-colors"
                  >
                    Send Another
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>

      {/* System Status Bar (Fixed Bottom) */}
      <div className="fixed bottom-0 left-0 w-full bg-black/90 border-t border-matrix/20 px-6 py-2 z-50 flex justify-between items-center text-[10px] tracking-widest">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Cpu size={12} className="text-matrix" />
            <span className="text-matrix/60 uppercase">CPU_LOAD:</span>
            <span className="text-matrix w-8">{cpuLoad}%</span>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <Database size={12} className="text-matrix" />
            <span className="text-matrix/60 uppercase">MEM_USAGE:</span>
            <span className="text-matrix">1.2GB / 16GB</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-matrix animate-pulse" />
          <span className="text-matrix uppercase">System_Online</span>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black border-t border-matrix/30 pt-16 pb-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-4 items-center">
          {/* Left Side */}
          <div className="flex items-center gap-4 cursor-pointer group" onClick={handleLogoClick}>
            <div className="p-3 border border-matrix rounded-lg group-hover:bg-matrix/10 transition-colors">
              <Shield className="text-matrix" size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-matrix tracking-tighter">ZAYED_SEC</h3>
              <p className="text-[10px] text-matrix/50 font-mono tracking-widest">SYSTEM SECURED</p>
            </div>
          </div>

          {/* Center - 4 columns */}
          <div className="md:col-span-4 flex justify-center">
            <div className="flex items-center gap-3 px-6 py-2 border border-matrix/50 rounded-full bg-matrix/5 whitespace-nowrap">
              <Lock size={14} className="text-matrix" />
              <span className="text-[10px] font-bold text-matrix tracking-widest">ENCRYPTED CONNECTION: TLS 1.3</span>
            </div>
          </div>

          {/* Right Side - 4 columns */}
          <div className="md:col-span-4 flex flex-col items-center md:items-end gap-4">
            <nav className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-2">
              {['ABOUT', 'SKILLS', 'PROJECTS', 'CONTACT'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-xs font-bold text-matrix/70 hover:text-matrix tracking-[0.2em] transition-colors">
                  {item}
                </a>
              ))}
            </nav>
            <p className="text-[10px] text-matrix/40 tracking-widest text-center md:text-right">
              © 2026 MD. ZUBAYER ZAYED | ALL PROTOCOLS RESERVED
            </p>
          </div>
        </div>

        {/* Floating Action Button */}
        <div className="fixed bottom-20 right-6 flex flex-col gap-4 z-50">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="flex flex-col gap-3"
          >
            <AnimatePresence>
              {showScrollTop && (
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  onClick={scrollToTop}
                  className="w-10 h-10 bg-matrix text-black rounded-full flex items-center justify-center hover:bg-white transition-all shadow-[0_0_15px_rgba(0,255,65,0.4)] mb-4"
                  title="Scroll to Top"
                >
                  <ArrowUp size={20} />
                </motion.button>
              )}
            </AnimatePresence>
            <a 
              href="https://wa.me/8801533814907" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 bg-matrix text-black rounded-full flex items-center justify-center hover:bg-white transition-all shadow-[0_0_20px_rgba(0,255,65,0.4)]"
              title="Contact on WhatsApp"
            >
              <MessageSquare size={24} />
            </a>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
