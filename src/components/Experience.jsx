import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiBriefcase,
  FiCalendar,
  FiCheckCircle,
  FiChevronDown,
  FiCpu,
  FiDatabase,
  FiLayers,
  FiLink,
  FiMapPin,
  FiTrendingUp,
} from 'react-icons/fi';
import {
  SiFastapi,
  SiNumpy,
  SiOpenstreetmap,
  SiPandas,
  SiPython,
  SiScikitlearn,
  SiStreamlit,
} from 'react-icons/si';
import { TbVectorBezier2 } from 'react-icons/tb';
import { FaBrain } from 'react-icons/fa';
import AnimatedSection from './AnimatedSection';
import { useTheme } from '../context/ThemeContext';
import { internshipData } from '../data/experience';

const techIconMap = {
  Python: SiPython,
  Pandas: SiPandas,
  NumPy: SiNumpy,
  'Scikit-learn': SiScikitlearn,
  'Gradient Boosting': FiTrendingUp,
  Streamlit: SiStreamlit,
  Folium: FiMapPin,
  OpenStreetMap: SiOpenstreetmap,
  RAG: TbVectorBezier2,
  LLMs: FaBrain,
  Embeddings: FiCpu,
  'Vector Search': FiDatabase,
  FastAPI: SiFastapi,
  'API Integration': FiLink,
};

const stageStylesDark = {
  implemented: {
    badge: 'bg-emerald-500/12 text-emerald-300 border-emerald-500/30',
    dot: 'bg-emerald-400',
    bar: 'from-emerald-500 via-teal-500 to-cyan-500',
    borderHover: 'hover:border-emerald-500/35',
  },
  exploratory: {
    badge: 'bg-violet-500/12 text-violet-300 border-violet-500/30',
    dot: 'bg-violet-400',
    bar: 'from-violet-500 via-indigo-500 to-cyan-500',
    borderHover: 'hover:border-violet-500/35',
  },
  prototype: {
    badge: 'bg-amber-500/12 text-amber-300 border-amber-500/30',
    dot: 'bg-amber-400',
    bar: 'from-amber-500 via-orange-500 to-rose-500',
    borderHover: 'hover:border-amber-500/35',
  },
};

const stageStylesLight = {
  implemented: {
    badge: 'bg-[#D9E6DF] text-[#2A493C] border-[#2A493C]/30',
    dot: 'bg-[#2A493C]',
    bar: 'from-[#2A493C] to-emerald-600',
    borderHover: 'hover:border-[#2A493C]/45',
  },
  exploratory: {
    badge: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    dot: 'bg-indigo-600',
    bar: 'from-indigo-600 to-violet-600',
    borderHover: 'hover:border-indigo-400/50',
  },
  prototype: {
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
    dot: 'bg-amber-600',
    bar: 'from-amber-600 to-orange-500',
    borderHover: 'hover:border-amber-400/50',
  },
};

function InternshipProjectCard({ project, isExpanded, onToggle, isDark }) {
  const stageStyle = isDark
    ? stageStylesDark[project.stageType] || stageStylesDark.implemented
    : stageStylesLight[project.stageType] || stageStylesLight.implemented;

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.22 }}
      className={`relative rounded-2xl overflow-hidden border transition-all duration-300 ${
        isDark
          ? `glass border-white/8 ${stageStyle.borderHover} shadow-xl`
          : `bg-white border-[#1D1D1F]/15 ${stageStyle.borderHover} shadow-sm hover:shadow-md`
      }`}
    >
      {/* Top gradient bar */}
      <div className={`h-1 w-full bg-gradient-to-r ${stageStyle.bar}`} />

      <div className="p-5 sm:p-6">
        {/* Top Row: Number, Title, Stage Badge, Expand Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-[11px] font-bold font-mono tracking-wider px-2.5 py-0.5 rounded-full border ${
                  isDark
                    ? 'bg-white/5 border-white/10 text-[#8b95a5]'
                    : 'bg-[#FAF8F5] border-[#1D1D1F]/15 text-[#1D1D1F]/70'
                }`}
              >
                Project {project.number}
              </span>

              <span
                className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full border ${stageStyle.badge}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${stageStyle.dot}`} />
                {project.stage}
              </span>

              {project.metrics.length > 0 && (
                <span
                  className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                    isDark
                      ? 'bg-cyan-500/10 border-cyan-500/25 text-cyan-300'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  }`}
                >
                  R² {project.metrics[0].value}
                </span>
              )}
            </div>

            <h4
              className={`text-lg sm:text-xl font-bold ${
                isDark ? 'text-[#f0f2f5] font-tech' : 'text-[#1D1D1F] font-serif-display'
              }`}
            >
              {project.title}
            </h4>
          </div>

          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isExpanded}
            className={`inline-flex items-center gap-1.5 self-start px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 shrink-0 cursor-pointer active:scale-95 ${
              isDark
                ? 'bg-white/5 border-white/10 text-[#f0f2f5] hover:border-violet-500/40 hover:bg-violet-500/10'
                : 'bg-[#FAF8F5] border-[#1D1D1F]/15 text-[#1D1D1F] hover:border-[#2A493C] hover:bg-[#D9E6DF]/40'
            }`}
          >
            <span>{isExpanded ? 'Hide Details' : 'Project Details'}</span>
            <FiChevronDown
              size={14}
              className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        {/* Summary Description */}
        <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-[#8b95a5]' : 'text-[#1D1D1F]/80'}`}>
          {project.description}
        </p>

        {/* Verified ML Metrics Grid (always visible when project has verified metrics) */}
        {project.metrics.length > 0 && (
          <div className="mb-4">
            <p
              className={`text-[11px] font-bold uppercase tracking-wider mb-2 ${
                isDark ? 'text-cyan-400' : 'text-[#2A493C]'
              }`}
            >
              Verified Model Performance
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className={`rounded-xl px-3.5 py-2.5 border transition-colors ${
                    isDark
                      ? metric.emphasis === 'primary'
                        ? 'bg-emerald-500/8 border-emerald-500/25'
                        : 'bg-white/3 border-white/8'
                      : metric.emphasis === 'primary'
                        ? 'bg-[#D9E6DF]/45 border-[#2A493C]/30'
                        : 'bg-[#FAF8F5] border-[#1D1D1F]/12'
                  }`}
                >
                  <p className={`text-[11px] font-medium ${isDark ? 'text-[#8b95a5]' : 'text-[#1D1D1F]/65'}`}>
                    {metric.label}
                  </p>
                  <p
                    className={`text-base sm:text-lg font-bold font-tech mt-0.5 ${
                      isDark
                        ? metric.emphasis === 'primary'
                          ? 'text-emerald-300'
                          : 'text-[#f0f2f5]'
                        : metric.emphasis === 'primary'
                          ? 'text-[#2A493C]'
                          : 'text-[#1D1D1F]'
                    }`}
                  >
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack Badges */}
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => {
            const IconComp = techIconMap[tech] || FiCpu;
            return (
              <span
                key={tech}
                className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg font-medium border ${
                  isDark
                    ? 'glass-light border-white/8 text-[#9CA3AF]'
                    : 'bg-[#FAF8F5] border-[#1D1D1F]/12 text-[#1D1D1F]/85'
                }`}
              >
                <IconComp size={12} className={isDark ? 'text-violet-400' : 'text-[#2A493C]'} />
                <span>{tech}</span>
              </span>
            );
          })}
        </div>

        {/* Expandable Technical Details */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              key={`${project.id}-details`}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div
                className={`mt-5 pt-5 border-t space-y-3 ${
                  isDark ? 'border-white/8' : 'border-[#1D1D1F]/10'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h5
                    className={`text-xs font-bold uppercase tracking-wider ${
                      isDark ? 'text-violet-300' : 'text-[#2A493C]'
                    }`}
                  >
                    {project.highlightsLabel}
                  </h5>
                </div>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className={`flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed ${
                        isDark ? 'text-[#8b95a5]' : 'text-[#1D1D1F]/80'
                      }`}
                    >
                      <FiCheckCircle
                        size={14}
                        className={`mt-1 shrink-0 ${isDark ? 'text-cyan-400' : 'text-[#2A493C]'}`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {project.outcomeNote && (
                  <p
                    className={`text-xs italic px-3.5 py-2.5 rounded-xl border ${
                      isDark
                        ? 'bg-white/3 border-white/6 text-[#8b95a5]'
                        : 'bg-[#FAF8F5] border-[#1D1D1F]/10 text-[#1D1D1F]/75'
                    }`}
                  >
                    {project.outcomeNote}
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

export default function Experience() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [expandedProjects, setExpandedProjects] = useState({
    'vcp-internship': true,
  });

  const toggleProject = (projectId) => {
    setExpandedProjects((prev) => ({
      ...prev,
      [projectId]: !prev[projectId],
    }));
  };

  return (
    <section
      id="experience"
      className={`relative overflow-hidden ${
        isDark ? 'section-padding bg-[#060912]' : 'py-24 bg-[#FAF8F5] border-b border-[#1D1D1F]/10'
      }`}
    >
      {/* Background ambient glows matching dark theme */}
      {isDark && (
        <>
          <div
            className="absolute top-10 left-0 w-[480px] h-[480px] rounded-full blur-[150px] pointer-events-none"
            style={{ background: 'rgba(124,58,237,0.05)' }}
          />
          <div
            className="absolute bottom-10 right-0 w-[420px] h-[420px] rounded-full blur-[140px] pointer-events-none"
            style={{ background: 'rgba(34,211,238,0.04)' }}
          />
        </>
      )}

      <div className={isDark ? 'relative z-10' : 'max-w-6xl mx-auto px-6 relative z-10'}>
        {/* Section Heading */}
        <AnimatedSection
          className={
            isDark
              ? 'text-center mb-16'
              : 'flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-[#1D1D1F]/10 pb-6'
          }
        >
          {isDark ? (
            <>
              <span className="section-eyebrow">Work Experience</span>
              <h2 className="section-title">Internship Experience</h2>
              <div className="section-divider mb-5"><span /></div>
              <p className="text-sm leading-[1.8] max-w-xl mx-auto" style={{ color: '#8b95a5' }}>
                Industry experience building end-to-end machine learning pipelines, RAG systems, FastAPI services, and interactive dashboards.
              </p>
            </>
          ) : (
            <>
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D9E6DF] border border-[#2A493C]/30 text-[#2A493C] text-xs font-semibold uppercase tracking-wider mb-3">
                  <FiBriefcase className="w-3.5 h-3.5 text-[#2A493C]" />
                  Work Experience
                </div>
                <h2 className="text-4xl sm:text-5xl font-serif-display font-bold text-[#1D1D1F]">
                  Internship Experience
                </h2>
              </div>
              <p className="text-[#1D1D1F]/70 text-sm sm:text-base max-w-md">
                Industry experience building machine learning pipelines, RAG workflows, FastAPI backends, and Streamlit applications.
              </p>
            </>
          )}
        </AnimatedSection>

        {/* Internship Timeline & Details */}
        <div className="space-y-12">
          {internshipData.map((internship) => (
            <div key={internship.id} className="relative md:pl-10">
              {/* Vertical timeline line on md+ */}
              <div
                className={`hidden md:block absolute left-3.5 top-8 bottom-4 w-px ${
                  isDark ? 'timeline-line' : 'timeline-line-light'
                }`}
              />

              {/* Timeline node icon on md+ */}
              <div
                className={`hidden md:flex absolute left-0 top-6 w-7 h-7 rounded-full items-center justify-center shadow-lg ${
                  isDark
                    ? 'bg-gradient-to-br from-violet-600 to-cyan-500 text-white ring-4 ring-violet-500/20'
                    : 'bg-[#2A493C] text-[#FAF8F5] ring-4 ring-[#D9E6DF]'
                }`}
              >
                <FiBriefcase size={13} />
              </div>

              <div className="space-y-8">
                {/* Main Internship Overview & Responsibilities Card */}
                <AnimatedSection direction="up">
                  <div
                    className={`relative rounded-2xl p-6 sm:p-8 overflow-hidden transition-all duration-300 ${
                      isDark
                        ? 'glass-card hover-glow shadow-2xl'
                        : 'bg-white border border-[#1D1D1F]/15 shadow-sm'
                    }`}
                  >
                    {/* Top gradient bar */}
                    <div
                      className={`h-1 bg-gradient-to-r -mx-6 sm:-mx-8 -mt-6 sm:-mt-8 mb-6 ${
                        isDark
                          ? 'from-violet-500 via-indigo-500 to-cyan-400'
                          : 'from-[#2A493C] via-emerald-600 to-[#D97762]'
                      }`}
                    />

                    {/* Header: Role, Company, Ongoing Status & Duration */}
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-6 border-b border-current/10">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border ${
                              isDark
                                ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
                                : 'bg-[#D9E6DF] border-[#2A493C]/25 text-[#2A493C]'
                            }`}
                          >
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                            </span>
                            {internship.status}
                          </span>

                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                              isDark
                                ? 'bg-violet-500/12 border-violet-500/25 text-violet-300'
                                : 'bg-[#FAF8F5] border-[#1D1D1F]/15 text-[#1D1D1F]/80'
                            }`}
                          >
                            <FiLayers size={12} />
                            {internship.type}
                          </span>
                        </div>

                        <h3
                          className={`text-2xl sm:text-3xl font-bold ${
                            isDark ? 'text-[#f0f2f5] font-tech' : 'text-[#1D1D1F] font-serif-display'
                          }`}
                        >
                          {internship.role}
                        </h3>

                        <p
                          className={`text-sm sm:text-base font-semibold ${
                            isDark ? 'text-cyan-400' : 'text-[#2A493C]'
                          }`}
                        >
                          {internship.company}
                        </p>
                      </div>

                      <div
                        className={`inline-flex items-center gap-2 self-start px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold ${
                          isDark
                            ? 'glass-light border-white/10 text-[#f0f2f5]'
                            : 'bg-[#FAF8F5] border-[#1D1D1F]/15 text-[#1D1D1F]'
                        }`}
                      >
                        <FiCalendar size={14} className={isDark ? 'text-violet-400' : 'text-[#2A493C]'} />
                        <span>{internship.duration}</span>
                      </div>
                    </div>

                    {/* Overview */}
                    <p
                      className={`mt-5 text-sm sm:text-base leading-relaxed ${
                        isDark ? 'text-[#8b95a5]' : 'text-[#1D1D1F]/80'
                      }`}
                    >
                      {internship.overview}
                    </p>

                    {/* Technical Responsibilities */}
                    <div className="mt-6 pt-6 border-t border-current/10">
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <h4
                          className={`text-xs font-bold uppercase tracking-widest ${
                            isDark ? 'text-violet-300' : 'text-[#2A493C]'
                          }`}
                        >
                          Technical Responsibilities
                        </h4>
                        <span
                          className={`text-xs font-mono ${
                            isDark ? 'text-[#8b95a5]' : 'text-[#1D1D1F]/60'
                          }`}
                        >
                          {internship.responsibilities.length} key areas
                        </span>
                      </div>

                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {internship.responsibilities.map((item) => (
                          <li
                            key={item}
                            className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs sm:text-sm leading-relaxed transition-colors ${
                              isDark
                                ? 'bg-white/[0.03] border-white/6 text-[#8b95a5] hover:border-violet-500/30 hover:text-[#f0f2f5]'
                                : 'bg-[#FAF8F5] border-[#1D1D1F]/10 text-[#1D1D1F]/85 hover:border-[#2A493C]/35'
                            }`}
                          >
                            <FiCheckCircle
                              size={15}
                              className={`mt-0.5 shrink-0 ${
                                isDark ? 'text-violet-400' : 'text-[#2A493C]'
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </AnimatedSection>

                {/* Key Projects During Internship */}
                <AnimatedSection direction="up" delay={0.08}>
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h4
                          className={`text-xl sm:text-2xl font-bold ${
                            isDark ? 'text-[#f0f2f5] font-tech' : 'text-[#1D1D1F] font-serif-display'
                          }`}
                        >
                          Key Projects During Internship
                        </h4>
                        <p className={`text-xs sm:text-sm mt-0.5 ${isDark ? 'text-[#8b95a5]' : 'text-[#1D1D1F]/70'}`}>
                          Implemented ML systems, active RAG development, and prototype workflows — click any project to expand technical details.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                        <span
                          className={`px-2.5 py-1 rounded-full border ${
                            isDark
                              ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
                              : 'bg-[#D9E6DF] border-[#2A493C]/25 text-[#2A493C]'
                          }`}
                        >
                          Implemented
                        </span>
                        <span
                          className={`px-2.5 py-1 rounded-full border ${
                            isDark
                              ? 'bg-violet-500/10 border-violet-500/25 text-violet-300'
                              : 'bg-indigo-50 border-indigo-200 text-indigo-800'
                          }`}
                        >
                          Active Dev
                        </span>
                        <span
                          className={`px-2.5 py-1 rounded-full border ${
                            isDark
                              ? 'bg-amber-500/10 border-amber-500/25 text-amber-300'
                              : 'bg-amber-50 border-amber-200 text-amber-800'
                          }`}
                        >
                          Prototype
                        </span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {internship.projects.map((project) => (
                        <InternshipProjectCard
                          key={project.id}
                          project={project}
                          isExpanded={Boolean(expandedProjects[project.id])}
                          onToggle={() => toggleProject(project.id)}
                          isDark={isDark}
                        />
                      ))}
                    </div>
                  </div>
                </AnimatedSection>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
