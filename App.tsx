
import React, { useRef, useMemo } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  Phone, 
  ExternalLink, 
  Award, 
  GraduationCap, 
  Briefcase, 
  Code, 
  Cpu
} from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, PerspectiveCamera, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'this';
import { RESUME_DATA } from './data';

const NavItem: React.FC<{ label: string; href: string }> = ({ label, href }) => (
  <a 
    href={href} 
    className="font-heading text-2xl tracking-widest hover:text-neon transition-colors duration-300"
  >
    {label}
  </a>
);

const SectionHeading: React.FC<{ title: string; subtitle?: string; outline?: boolean }> = ({ title, subtitle, outline }) => (
  <div className="mb-12">
    <h2 className={`text-7xl md:text-9xl font-heading leading-none ${outline ? 'text-outline' : 'text-neon'}`}>
      {title}
    </h2>
    {subtitle && <p className="text-xl md:text-2xl mt-2 text-white/60 font-light tracking-widest uppercase">{subtitle}</p>}
  </div>
);

const SkillBar: React.FC<{ name: string; level: number }> = ({ name, level }) => (
  <div className="mb-6">
    <div className="flex justify-between items-center mb-2">
      <span className="font-heading text-2xl uppercase tracking-widest">{name}</span>
      <span className="text-neon font-bold">{level}/5</span>
    </div>
    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
      <div 
        className="h-full bg-neon transition-all duration-1000" 
        style={{ width: `${(level / 5) * 100}%` }}
      />
    </div>
  </div>
);

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={`bg-charcoal border border-white/10 p-8 rounded-2xl hover:border-neon/50 transition-all duration-300 group ${className}`}>
    {children}
  </div>
);

// The 3D Component - circles removed as requested
const AbstractScene = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.15;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.25;
    }
  });

  return (
    <>
      <Float speed={3} rotationIntensity={2} floatIntensity={1.5}>
        <mesh ref={meshRef}>
          <octahedronGeometry args={[2.5, 0]} />
          <MeshDistortMaterial
            color="#D7FF00"
            speed={4}
            distort={0.4}
            radius={1}
            wireframe
            transparent
            opacity={0.8}
          />
        </mesh>
      </Float>

      {/* Ambient background point for a hint of structure */}
      <points>
        <sphereGeometry args={[4, 32, 32]} />
        <pointsMaterial color="#D7FF00" size={0.015} transparent opacity={0.1} />
      </points>
    </>
  );
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-charcoal text-white font-body selection:bg-neon selection:text-charcoal overflow-x-hidden">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 bg-charcoal/80 backdrop-blur-md border-b border-white/5 flex justify-between items-center">
        <div className="font-heading text-4xl tracking-tighter">
          SPS<span className="text-neon">.</span>
        </div>
        <div className="hidden md:flex gap-12">
          <NavItem label="ABOUT" href="#about" />
          <NavItem label="EXPERIENCE" href="#experience" />
          <NavItem label="PROJECTS" href="#projects" />
          <NavItem label="SKILLS" href="#skills" />
        </div>
        <a 
          href={`mailto:${RESUME_DATA.email}`}
          className="bg-neon text-charcoal font-heading text-xl px-8 py-2 rounded-full hover:bg-lime transition-all transform hover:scale-105 active:scale-95"
        >
          CONNECT
        </a>
      </nav>

      <main className="pt-24 md:pt-32">
        {/* Hero Section */}
        <section id="hero" className="px-8 min-h-[95vh] flex flex-col justify-center relative overflow-hidden">
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] items-center gap-4 z-10">
            <div className="flex flex-col items-start">
              {/* SHAWN - Font changed to Bebas Neue (font-heading) for a taller, more energetic feel */}
              <h1 className="text-[9rem] md:text-[18rem] font-heading tracking-tighter text-neon uppercase select-none pt-4 md:pt-8 leading-[0.75]">
                SHAWN
              </h1>
              
              {/* Paul - Extreme tight vertical spacing */}
              <div className="flex items-center -mt-6 md:-mt-16 mb-[-1.5rem] md:mb-[-2.5rem] z-20">
                <span className="text-white font-serifItalic italic normal-case text-5xl md:text-[11rem] leading-none drop-shadow-[0_0_60px_rgba(0,0,0,1)]">Paul</span>
              </div>
              
              {/* STANLEY - Font changed to Bebas Neue (font-heading) */}
              <h1 className="text-[9rem] md:text-[18rem] font-heading tracking-tighter text-neon uppercase select-none leading-[0.75] pb-4">
                STANLEY
              </h1>
            </div>

            {/* 3D Model Area */}
            <div className="hidden lg:block h-[600px] w-full relative">
              <Canvas shadows dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 0, 10]} />
                <ambientLight intensity={0.4} />
                <pointLight position={[10, 10, 10]} intensity={2} color="#D7FF00" />
                <AbstractScene />
              </Canvas>
            </div>
          </div>

          <div className="max-w-7xl mx-auto w-full relative z-10">
            <div className="flex flex-col md:flex-row gap-8 mt-12 md:mt-20 items-start md:items-center justify-between border-t border-white/5 pt-12">
              <p className="text-xl md:text-2xl font-light uppercase tracking-[0.2em] max-w-4xl opacity-70 leading-relaxed">
                {RESUME_DATA.title} <br/> 
                <span className="text-neon font-heading text-3xl align-middle">@IIT MADRAS</span> & <span className="text-neon font-heading text-3xl align-middle">@KARUNYA</span>
              </p>
              <div className="flex gap-10">
                <a href={`https://${RESUME_DATA.github}`} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-neon transition-all hover:scale-110"><Github size={36} /></a>
                <a href={`https://${RESUME_DATA.linkedin}`} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-neon transition-all hover:scale-110"><Linkedin size={36} /></a>
                <a href={`mailto:${RESUME_DATA.email}`} className="text-white/40 hover:text-neon transition-all hover:scale-110"><Mail size={36} /></a>
              </div>
            </div>
          </div>

          {/* Background Ambient Glow */}
          <div className="absolute top-1/2 right-[-10%] -translate-y-1/2 w-1/2 h-1/2 bg-neon/5 blur-[160px] rounded-full -z-10 pointer-events-none"></div>
        </section>

        {/* About / Summary */}
        <section id="about" className="py-32 px-8 bg-olive/5">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-24 items-center">
            <div className="relative group">
              <div className="absolute -inset-8 bg-neon/10 rounded-2xl blur-3xl group-hover:bg-neon/20 transition-all"></div>
              <img 
                src="https://picsum.photos/seed/shawn/1000/1000" 
                alt="Shawn Paul" 
                className="relative rounded-2xl border border-white/10 grayscale hover:grayscale-0 transition-all duration-1000 aspect-square object-cover"
              />
            </div>
            <div>
              <SectionHeading title="WHO AM I?" subtitle="THE BRIEF" />
              <p className="text-xl md:text-3xl leading-relaxed font-light text-white/70">
                {RESUME_DATA.summary}
              </p>
              <div className="mt-16 flex flex-wrap gap-12">
                <div className="flex items-center gap-4 text-white/40 group">
                  <MapPin className="text-neon group-hover:scale-125 transition-transform" size={28} /> 
                  <span className="uppercase tracking-widest text-lg">{RESUME_DATA.location}</span>
                </div>
                <div className="flex items-center gap-4 text-white/40 group">
                  <Phone className="text-neon group-hover:scale-125 transition-transform" size={28} /> 
                  <span className="uppercase tracking-widest text-lg">{RESUME_DATA.phone}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience & Education */}
        <section id="experience" className="py-32 px-8">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-32">
            
            {/* Experience */}
            <div>
              <SectionHeading title="EXP." outline />
              <div className="space-y-8">
                {RESUME_DATA.experience.map((exp, idx) => (
                  <Card key={idx}>
                    <div className="flex justify-between items-start mb-6">
                      <div className="bg-neon/10 p-4 rounded-xl text-neon">
                        <Briefcase size={28} />
                      </div>
                      <span className="text-white/30 font-heading text-xl tracking-widest">{exp.period}</span>
                    </div>
                    <h3 className="text-3xl font-heading mb-2 group-hover:text-neon transition-colors tracking-wide">{exp.role}</h3>
                    <p className="text-white/40 text-xl uppercase tracking-[0.2em]">{exp.company}</p>
                  </Card>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <SectionHeading title="EDU." outline />
              <div className="space-y-8">
                {RESUME_DATA.education.map((edu, idx) => (
                  <Card key={idx}>
                    <div className="flex justify-between items-start mb-6">
                      <div className="bg-neon/10 p-4 rounded-xl text-neon">
                        <GraduationCap size={28} />
                      </div>
                      <span className="text-white/30 font-heading text-xl tracking-widest">{edu.period}</span>
                    </div>
                    <h3 className="text-3xl font-heading mb-2 group-hover:text-neon transition-colors tracking-wide">{edu.degree} in {edu.major}</h3>
                    <p className="text-white/40 text-xl uppercase tracking-[0.2em]">{edu.institution}</p>
                    <div className="mt-6 inline-block bg-white/5 px-6 py-2 rounded-lg text-neon text-lg font-bold">
                      GPA: {edu.score}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-32 px-8 bg-neon text-charcoal">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-9xl md:text-[14rem] font-heading leading-none mb-24 tracking-tighter">
              PROJECTS<span className="opacity-10 text-outline" style={{ WebkitTextStrokeColor: '#0D0D0D' }}>.</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-12 text-white">
              {RESUME_DATA.projects.map((proj, idx) => (
                <div key={idx} className="bg-charcoal p-12 rounded-[2.5rem] group relative overflow-hidden border border-white/5">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-neon/5 -mr-24 -mt-24 rounded-full blur-3xl group-hover:bg-neon/10 transition-all"></div>
                  <Code className="text-neon mb-8" size={48} />
                  <h3 className="text-4xl font-heading mb-6 leading-tight group-hover:text-neon transition-colors">{proj.name}</h3>
                  <p className="text-white/40 text-lg mb-12 leading-relaxed font-light">{proj.description}</p>
                  <a 
                    href={proj.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-4 text-neon font-heading text-2xl tracking-widest hover:gap-8 transition-all"
                  >
                    VIEW REPO <ExternalLink size={24} />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Awards & Certs */}
        <section className="py-32 px-8">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-32">
            <div>
              <SectionHeading title="AWARDS" outline />
              <div className="space-y-8">
                {RESUME_DATA.awards.map((award, idx) => (
                  <div key={idx} className="flex gap-8 items-center group">
                    <div className="w-16 h-16 flex-shrink-0 bg-white/5 rounded-2xl flex items-center justify-center text-neon group-hover:bg-neon group-hover:text-charcoal transition-all duration-500">
                      <Award size={32} />
                    </div>
                    <div>
                      <h4 className="font-heading text-3xl uppercase tracking-wide">{award.title}</h4>
                      <p className="text-white/30 tracking-[0.3em] uppercase text-sm mt-1">{award.organization}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionHeading title="CERTS." outline />
              <div className="grid grid-cols-2 gap-8">
                {RESUME_DATA.certifications.map((cert, idx) => (
                  <div key={idx} className="p-8 border border-white/5 rounded-3xl hover:bg-white/5 transition-all group">
                    <Cpu className="text-neon/40 group-hover:text-neon transition-colors mb-4" size={32} />
                    <h4 className="font-heading uppercase text-2xl leading-tight">{cert.name}</h4>
                    <p className="text-white/20 text-xs tracking-widest uppercase mt-3">{cert.issuer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Skills & Languages */}
        <section id="skills" className="py-32 px-8 bg-olive/5">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-32">
            <div>
              <SectionHeading title="SKILLS" outline />
              <div className="flex flex-wrap gap-6">
                {RESUME_DATA.skills.map((skill, idx) => (
                  <div key={idx} className="bg-charcoal border border-white/10 px-10 py-5 rounded-2xl font-heading text-3xl tracking-widest hover:bg-neon hover:text-charcoal transition-all cursor-default">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionHeading title="LANGS." outline />
              <div className="space-y-4">
                {RESUME_DATA.languages.map((lang, idx) => (
                  <SkillBar key={idx} name={lang.name} level={lang.level} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-40 px-8 border-t border-white/5 text-center bg-charcoal">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-8xl md:text-[12rem] font-heading text-neon mb-12 leading-none">LET'S CONNECT</h2>
            <p className="text-2xl md:text-4xl text-white/30 mb-20 font-light tracking-wide uppercase">Engineering the Future, one product at a time.</p>
            <div className="flex flex-col md:flex-row justify-center items-center gap-16">
               <a href={`mailto:${RESUME_DATA.email}`} className="text-4xl md:text-7xl font-heading hover:text-neon transition-all underline decoration-neon/20 underline-offset-[16px] hover:decoration-neon/100 decoration-8">
                 EMAIL ME
               </a>
               <span className="hidden md:block text-white/10 text-4xl">/</span>
               <a href={`https://${RESUME_DATA.linkedin}`} target="_blank" rel="noopener noreferrer" className="text-4xl md:text-7xl font-heading hover:text-neon transition-all">
                 LINKEDIN
               </a>
            </div>
          </div>
          <p className="mt-48 text-white/10 text-xs tracking-[1em] uppercase">
            © 2024 SHAWN PAUL STANLEY — MODERN BRUTALIST AESTHETIC
          </p>
        </footer>
      </main>
    </div>
  );
};

export default App;
