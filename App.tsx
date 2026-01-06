
import React, { useState } from 'react';
import { 
  Stethoscope, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Mail, 
  Linkedin, 
  Phone, 
  MapPin, 
  CheckCircle,
  Menu,
  X,
  ChevronRight,
  Target,
  Users
} from 'lucide-react';
import { Experience, Education, Certification, Program } from './types';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'project' | 'clinical'>('project');

  const projectExperiences: Program[] = [
    {
      title: "Cervical Cancer Awareness, Screening & Vaccination Program",
      period: "December 2025 – Present",
      details: [
        "Led end-to-end planning and execution targeting screening of over 100 women.",
        "Developed comprehensive project proposals, implementation plans, and budgets.",
        "Recruited and supervised multidisciplinary clinical teams and volunteers.",
        "Managed stakeholder engagement with partners and health professionals.",
        "Designed culturally appropriate educational materials to improve participation."
      ]
    },
    {
      title: "Hepatitis B Awareness, Screening & Vaccination Program",
      period: "April 2025 – September 2025",
      details: [
        "Supported planning and implementation contributing to improved community access.",
        "Coordinated vaccine procurement and ensured proper cold chain management.",
        "Facilitated multi-dose vaccination schedule follow-ups for participants.",
        "Engaged stakeholders to strengthen outreach reach and sustainability.",
        "Contributed to post-activity documentation and lessons-learned reviews."
      ]
    },
    {
      title: "Antenatal Mental Health Awareness Program",
      period: "September 2025",
      details: [
        "Coordinated focused antenatal mental health awareness initiatives.",
        "Led collaboration with Rotaract and the Nigerian Navy.",
        "Managed procurement of educational materials and souvenirs within budget.",
        "Distributed tailored educational resources to antenatal populations."
      ]
    },
    {
      title: "NiMSA Southwest Regional Convention",
      period: "August 2021",
      details: [
        "Lead organizer for a regional convention hosting over 500 delegates from 14 schools.",
        "Managed budgeting and procurement for housing and catering services.",
        "Led logistics planning for accommodation and feeding over a four-day period."
      ]
    }
  ];

  const clinicalExperiences: Experience[] = [
    {
      title: "Medical Doctor",
      organization: "Nigerian Navy Sickbay",
      location: "Lagos, Nigeria",
      period: "January 2025 – December 2025",
      responsibilities: [
        "Delivered comprehensive outpatient and emergency care in a structured health system.",
        "Coordinated care across multidisciplinary teams for quality service delivery.",
        "Supported operational efficiency through documentation and triage prioritization.",
        "Designed informal onboarding structures to improve clinical quality and accountability."
      ]
    },
    {
      title: "Medical Doctor",
      organization: "Omolola Specialist Hospital",
      location: "Ilorin, Nigeria",
      period: "October 2023 – December 2024",
      responsibilities: [
        "Identified operational bottlenecks and implemented adjustments to improve patient experience.",
        "Led and supervised junior doctors and nursing staff for protocol compliance.",
        "Managed high patient volumes while maintaining efficient workflows.",
        "Conducted home-based care services for underserved patients.",
        "Performed minor surgical procedures under local anesthesia with precision."
      ]
    },
    {
      title: "Medical Doctor",
      organization: "Bowen University Teaching Hospital",
      location: "Ogbomoso, Nigeria",
      period: "October 2022 – September 2023",
      responsibilities: [
        "Provided clinical care across diverse patient populations in a tertiary environment.",
        "Mentored medical students and junior doctors for workforce development.",
        "Coordinated discharge planning with social services for vulnerable patients."
      ]
    }
  ];

  const educations: Education[] = [
    {
      degree: "Bachelor of Medicine, Bachelor of Surgery (MBBS)",
      school: "Bowen University",
      location: "Osun State, Nigeria",
      year: "2022"
    },
    {
      degree: "B.Sc. Biochemistry (Intercalated)",
      school: "Bowen University",
      location: "Osun State, Nigeria",
      year: "2018",
      honors: "First Class Honours"
    }
  ];

  const certifications: Certification[] = [
    { name: "Associate Member", issuer: "Chartered Institute of Project Management (ACIPM)", year: "2025" },
    { name: "Project Management Professional (PMP)", issuer: "American Association of Project Management (Nigerian Chapter)", year: "2025" },
    { name: "BLS & ACLS", issuer: "NHCPS", year: "2024" }
  ];

  const leadershipPoints = [
    "President, Medical Community Development Scheme, NYSC (2025)",
    "Medical Team Lead, Celebration Church, Ilorin Campus (2024)",
    "President, Bowen Association of Medical Students (2021–2022)",
    "National Executive Council Member, Nigerian Medical Students Association (2020–2022)",
    "Head of Operations, Standing Committee on Human Rights and Peace (2019–2020)"
  ];

  const competencies = [
    { title: "Project Management", desc: "Process improvement, budgeting, and planning." },
    { title: "Health Programs", desc: "Implementation, monitoring, and reporting." },
    { title: "Team Leadership", desc: "Stakeholder and multidisciplinary team management." },
    { title: "Clinical Care", desc: "Emergency, acute, and specialized medical care." }
  ];

  const NavItem: React.FC<{ href: string; label: string }> = ({ href, label }) => (
    <a 
      href={href} 
      className="block text-slate-600 hover:text-teal-600 font-semibold transition-colors duration-200 py-2 md:py-0 text-[15px] tracking-wide"
      onClick={() => setIsMenuOpen(false)}
    >
      {label}
    </a>
  );

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-slate-900 selection:bg-teal-100 font-display">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-lg z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <span className="text-xl font-bold tracking-[0.1em] text-teal-800 uppercase font-display">A. ADEOLUWA</span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-10">
              <NavItem href="#about" label="ABOUT" />
              <NavItem href="#competencies" label="EXPERTISE" />
              <NavItem href="#experience" label="EXPERIENCE" />
              <NavItem href="#education" label="BACKGROUND" />
              <NavItem href="#contact" label="CONTACT" />
            </div>

            {/* Mobile Nav Toggle */}
            <div className="md:hidden">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-600 hover:text-teal-600 p-2 transition-transform active:scale-95"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 animate-in slide-in-from-top duration-300">
            <div className="px-6 pt-2 pb-10 flex flex-col space-y-4">
              <NavItem href="#about" label="ABOUT" />
              <NavItem href="#competencies" label="EXPERTISE" />
              <NavItem href="#experience" label="EXPERIENCE" />
              <NavItem href="#education" label="BACKGROUND" />
              <NavItem href="#contact" label="CONTACT" />
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="about" className="pt-40 pb-24 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-center lg:text-left z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold tracking-widest uppercase mb-6">
              <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></div>
              Medical Doctor & Project Manager
            </div>
            <h1 className="text-5xl lg:text-[80px] font-serif font-bold text-slate-900 mb-8 leading-[1.05] tracking-tight">
              Clinical Insight meets <span className="text-teal-700 italic">Operational Strategy</span>.
            </h1>
            <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
              A healthcare professional with over three years of clinical excellence, bridging the gap between direct patient care and high-impact project management.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-5">
              <a href="#contact" className="px-10 py-4 bg-teal-800 text-white rounded-full font-bold hover:bg-teal-900 transition-all shadow-xl shadow-teal-800/20 active:scale-95">
                Contact Me
              </a>
              <a href="#experience" className="px-10 py-4 border-2 border-slate-200 text-slate-700 rounded-full font-bold hover:bg-slate-50 transition-all active:scale-95">
                View Work
              </a>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="w-full aspect-[4/5] lg:aspect-square bg-slate-100 rounded-[40px] overflow-hidden relative shadow-3xl">
              <img 
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1964&auto=format&fit=crop" 
                alt="Adeogo Adeoluwa Professional Portrait Concept" 
                className="w-full h-full object-cover grayscale brightness-90 contrast-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-950/40 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-10 left-10 right-10 bg-white/95 backdrop-blur-sm p-8 rounded-3xl shadow-2xl flex items-center gap-5 border border-white/20">
                <div className="bg-teal-100 p-4 rounded-2xl text-teal-800">
                  <Target size={28} strokeWidth={2.5} />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1">Impact Focus</div>
                  <div className="text-slate-900 font-bold text-lg">Health Systems Strengthening</div>
                </div>
              </div>
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-teal-50 rounded-full blur-3xl -z-10 opacity-60"></div>
          </div>
        </div>
      </section>

      {/* Competencies */}
      <section id="competencies" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-serif font-bold text-slate-900 mb-5">Core Expertise</h2>
            <p className="text-slate-500 max-w-xl mx-auto font-medium">Strategic skills cultivated at the intersection of medicine and project delivery.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {competencies.map((skill, idx) => (
              <div key={idx} className="p-10 bg-[#FAFAFA] rounded-[32px] border border-slate-50 hover:bg-white hover:shadow-2xl hover:shadow-teal-100 transition-all duration-500 group">
                <div className="w-14 h-14 bg-white text-teal-700 rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 group-hover:bg-teal-700 group-hover:text-white transition-all">
                  {idx === 0 && <Briefcase size={28} />}
                  {idx === 1 && <Target size={28} />}
                  {idx === 2 && <Users size={28} />}
                  {idx === 3 && <Stethoscope size={28} />}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">{skill.title}</h3>
                <p className="text-slate-500 leading-relaxed font-medium">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-[#F8FAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-10">
            <div>
              <h2 className="text-4xl font-serif font-bold text-slate-900 mb-5">Professional Portfolio</h2>
              <p className="text-slate-500 font-medium">Strategic clinical leadership and project management milestones.</p>
            </div>
            
            {/* Toggle Tabs - FIXED for Mobile Width */}
            <div className="flex w-full md:w-auto p-1.5 bg-slate-100 rounded-2xl">
              <button 
                onClick={() => setActiveTab('project')}
                className={`flex-1 md:flex-none px-8 py-3 rounded-xl font-bold text-sm tracking-wide transition-all ${activeTab === 'project' ? 'bg-white text-teal-800 shadow-md scale-100' : 'text-slate-500 hover:text-slate-800 scale-95'}`}
              >
                PROJECTS
              </button>
              <button 
                onClick={() => setActiveTab('clinical')}
                className={`flex-1 md:flex-none px-8 py-3 rounded-xl font-bold text-sm tracking-wide transition-all ${activeTab === 'clinical' ? 'bg-white text-teal-800 shadow-md scale-100' : 'text-slate-500 hover:text-slate-800 scale-95'}`}
              >
                CLINICAL
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-10">
              {activeTab === 'project' ? (
                projectExperiences.map((proj, idx) => (
                  <div key={idx} className="bg-white p-10 rounded-[32px] shadow-sm border border-slate-50 group hover:border-teal-100 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
                      <h3 className="text-2xl font-bold text-slate-900 tracking-tight leading-snug group-hover:text-teal-800 transition">{proj.title}</h3>
                      <span className="text-xs font-black text-teal-700 bg-teal-50 px-4 py-2 rounded-full whitespace-nowrap tracking-widest">{proj.period}</span>
                    </div>
                    <ul className="space-y-4">
                      {proj.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex gap-4 text-slate-500 font-medium leading-relaxed">
                          <CheckCircle size={20} className="text-teal-500 mt-1 shrink-0" strokeWidth={2.5} />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))
              ) : (
                clinicalExperiences.map((exp, idx) => (
                  <div key={idx} className="bg-white p-10 rounded-[32px] shadow-sm border border-slate-50 group hover:border-teal-100 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-4">
                      <h3 className="text-2xl font-bold text-slate-900 tracking-tight leading-snug group-hover:text-teal-800 transition">{exp.title}</h3>
                      <span className="text-xs font-black text-teal-700 bg-teal-50 px-4 py-2 rounded-full whitespace-nowrap tracking-widest">{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2 text-teal-600/70 mb-8 font-bold text-sm tracking-wide">
                      <MapPin size={16} strokeWidth={3} />
                      <span className="uppercase">{exp.organization}, {exp.location}</span>
                    </div>
                    <ul className="space-y-4">
                      {exp.responsibilities.map((res, rIdx) => (
                        <li key={rIdx} className="flex gap-4 text-slate-500 font-medium leading-relaxed">
                          <CheckCircle size={20} className="text-teal-500 mt-1 shrink-0" strokeWidth={2.5} />
                          <span>{res}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))
              )}
            </div>

            <div className="lg:col-span-4 space-y-10">
              <div className="bg-teal-900 text-white p-10 rounded-[40px] shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10 blur-2xl"></div>
                <h4 className="text-2xl font-serif font-bold mb-8 relative z-10">Leadership</h4>
                <ul className="space-y-6 relative z-10">
                  {leadershipPoints.map((lead, idx) => (
                    <li key={idx} className="flex gap-4 text-teal-50/80 text-[15px] font-medium leading-relaxed">
                      <ChevronRight size={18} className="text-teal-400 mt-0.5 shrink-0" strokeWidth={3} />
                      <span>{lead}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm">
                <h4 className="text-2xl font-serif font-bold mb-8 text-slate-900">Expert Languages</h4>
                <div className="space-y-8">
                  <div>
                    <div className="flex justify-between text-sm font-bold mb-3 tracking-wide text-slate-700">
                      <span>ENGLISH</span>
                      <span className="text-teal-600">NATIVE</span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                      <div className="h-full bg-teal-700 w-full rounded-full"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm font-bold mb-3 tracking-wide text-slate-700">
                      <span>YORUBA</span>
                      <span className="text-teal-600">ADVANCED</span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                      <div className="h-full bg-teal-700 w-[85%] rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Certs */}
      <section id="education" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <div className="flex items-center gap-4 mb-12">
                <div className="bg-teal-50 p-4 rounded-2xl text-teal-800">
                  <GraduationCap size={32} strokeWidth={2.5} />
                </div>
                <h2 className="text-3xl font-serif font-bold text-slate-900">Education</h2>
              </div>
              <div className="space-y-10">
                {educations.map((edu, idx) => (
                  <div key={idx} className="relative pl-10 border-l-2 border-slate-100 group">
                    <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-white border-4 border-slate-100 group-hover:border-teal-600 group-hover:bg-teal-600 transition-all duration-300"></div>
                    <div className="text-xs font-black text-teal-700 mb-2 tracking-widest">{edu.year}</div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2 tracking-tight">{edu.degree}</h3>
                    <p className="text-slate-500 font-bold text-sm tracking-wide uppercase mb-1">{edu.school}</p>
                    <p className="text-slate-400 font-medium text-sm mb-2">{edu.location}</p>
                    {edu.honors && <p className="text-teal-800 font-black text-xs uppercase tracking-widest bg-teal-50/50 inline-block px-3 py-1 rounded-md">{edu.honors}</p>}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-4 mb-12">
                <div className="bg-teal-50 p-4 rounded-2xl text-teal-800">
                  <Award size={32} strokeWidth={2.5} />
                </div>
                <h2 className="text-3xl font-serif font-bold text-slate-900">Professional Licenses</h2>
              </div>
              <div className="grid grid-cols-1 gap-6">
                {certifications.map((cert, idx) => (
                  <div key={idx} className="p-8 bg-slate-50/50 rounded-3xl border border-slate-100 flex items-start gap-6 hover:bg-white hover:shadow-xl hover:shadow-slate-200 transition-all duration-300">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0">
                      <CheckCircle className="text-teal-600" size={24} strokeWidth={2.5} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-lg tracking-tight mb-1">{cert.name}</h3>
                      <p className="text-sm text-slate-400 font-bold uppercase tracking-widest mb-3">{cert.issuer}</p>
                      <span className="inline-block text-[10px] font-black text-teal-800 bg-teal-100 px-3 py-1 rounded-full uppercase tracking-widest">{cert.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-900 text-white selection:bg-teal-800 selection:text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl lg:text-6xl font-serif font-bold mb-10 tracking-tight">Let's Strengthen Health <span className="text-teal-400 italic">Systems</span> Together.</h2>
            <p className="text-xl text-slate-400 mb-16 leading-relaxed font-medium">
              Open for collaborations in public health program strategy, clinical operational optimization, and technical healthcare consulting.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <a 
                href="mailto:aadeogo@gmail.com" 
                className="flex flex-col items-center p-10 bg-white/5 rounded-[40px] border border-white/5 hover:bg-white/10 hover:border-white/10 hover:scale-[1.02] transition-all duration-300 group cursor-pointer"
                title="Send me an email"
              >
                <div className="w-14 h-14 bg-teal-500/10 text-teal-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-teal-500 group-hover:text-white transition-all">
                  <Mail size={28} strokeWidth={2.5} />
                </div>
                <span className="font-bold text-lg tracking-tight mb-1">Email Me</span>
                <span className="text-slate-400 text-sm font-medium">aadeogo@gmail.com</span>
              </a>

              <a 
                href="https://www.linkedin.com/in/adeogo-adeoluwa/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex flex-col items-center p-10 bg-white/5 rounded-[40px] border border-white/5 hover:bg-white/10 hover:border-white/10 hover:scale-[1.02] transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-blue-500/10 text-blue-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white transition-all">
                  <Linkedin size={28} strokeWidth={2.5} />
                </div>
                <span className="font-bold text-lg tracking-tight mb-1">Connect</span>
                <span className="text-slate-400 text-sm font-medium">LinkedIn Profile</span>
              </a>

              <div className="flex flex-col items-center p-10 bg-white/5 rounded-[40px] border border-white/5 group">
                <div className="w-14 h-14 bg-emerald-500/10 text-emerald-400 rounded-2xl flex items-center justify-center mb-6">
                  <Phone size={28} strokeWidth={2.5} />
                </div>
                <span className="font-bold text-lg tracking-tight mb-1">Call</span>
                <span className="text-slate-400 text-sm font-medium">+234 903 401 2774</span>
              </div>
            </div>

            <div className="mt-20 pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10 text-slate-500 text-sm font-bold tracking-widest uppercase">
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-teal-50" strokeWidth={3} />
                <span className="text-slate-400">Lagos State, Nigeria</span>
              </div>
              <p className="font-medium text-slate-600 capitalize tracking-normal">&copy; {new Date().getFullYear()} Adeogo Adeoluwa. Professional Portfolio.</p>
              <div className="flex gap-6">
                <span className="hover:text-teal-400 transition cursor-default">Public Health</span>
                <span className="hover:text-teal-400 transition cursor-default">Chess</span>
                <span className="hover:text-teal-400 transition cursor-default">Volleyball</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default App;
