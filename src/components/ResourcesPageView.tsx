import React from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Briefcase, FileText } from 'lucide-react'
import { BLOG_POSTS, CAREER_ROLES } from '../data/resourcesData'

interface ResourcesPageViewProps {
  section: 'blog' | 'careers'
  onNavigate: (route: string) => void
  onApplyRole: () => void
}

export const ResourcesPageView: React.FC<ResourcesPageViewProps> = ({
  section,
  onNavigate,
  onApplyRole,
}) => {
  const isBlog = section === 'blog'

  return (
    <motion.section
      key={section}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="relative min-h-[calc(100vh-92px)] bg-[#F8FAFC] text-[#0F1056] overflow-hidden pt-8 pb-20 sm:pt-12 sm:pb-24"
    >
      {/* Subtle Light Mesh Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_75%_60%_at_75%_20%,rgba(99,102,241,0.12),transparent_70%),radial-gradient(ellipse_50%_50%_at_15%_30%,rgba(15,16,86,0.05),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Top Back Link & Section Switcher */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="group inline-flex items-center gap-2 py-1 font-instrument text-xs font-medium text-[#0F1056]/80 hover:text-[#6366F1] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#6366F1] transition-transform group-hover:-translate-x-0.5" />
            <span>Back to SKYWAY GLOBAL</span>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onNavigate('/resources/blog')}
              className={`rounded-full px-3.5 py-1.5 font-instrument text-[11px] font-medium transition-all ${
                isBlog
                  ? 'bg-[#6366F1] text-white shadow-sm'
                  : 'bg-white text-[#475569] hover:text-[#0F1056] border border-[#0F1056]/10'
              }`}
            >
              Blog &amp; Playbooks
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/resources/careers')}
              className={`rounded-full px-3.5 py-1.5 font-instrument text-[11px] font-medium transition-all ${
                !isBlog
                  ? 'bg-[#6366F1] text-white shadow-sm'
                  : 'bg-white text-[#475569] hover:text-[#0F1056] border border-[#0F1056]/10'
              }`}
            >
              Careers
            </button>
          </div>
        </div>

        {/* Page Header */}
        <div className="space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#0F1056]/10 px-3.5 py-1.5 shadow-sm">
            {isBlog ? (
              <FileText className="w-3.5 h-3.5 text-[#6366F1]" />
            ) : (
              <Briefcase className="w-3.5 h-3.5 text-[#6366F1]" />
            )}
            <span className="font-instrument text-[11px] font-semibold uppercase tracking-wider text-[#0F1056]">
              {isBlog
                ? 'SKYWAY Intelligence Briefings'
                : 'Remote-First Across 40+ Countries'}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F1056] leading-[1.34]">
            {isBlog
              ? 'Global Hiring Playbooks & Legal Updates'
              : 'Build the Infrastructure for Borderless Work'}
          </h1>
        </div>

        {/* Same Options as the Pop-ups */}
        {isBlog ? (
          <div className="space-y-4">
            {BLOG_POSTS.map((post) => (
              <div
                key={post.title}
                className="rounded-2xl border-2 border-[#0F1056]/[0.14] bg-white p-6 hover:border-[#6366F1]/55 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-14px_rgba(99,102,241,0.2)] transition-all duration-200"
              >
                <div className="flex items-center justify-between font-instrument text-xs font-semibold text-[#6366F1] mb-2">
                  <span>{post.tag}</span>
                  <span className="text-[#475569] font-medium">{post.read}</span>
                </div>
                <h2 className="font-display text-lg sm:text-xl font-bold leading-[1.4] text-[#0F1056]">
                  {post.title}
                </h2>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {CAREER_ROLES.map((job) => (
              <div
                key={job.role}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border-2 border-[#0F1056]/[0.14] bg-white p-6 hover:border-[#6366F1]/55 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-14px_rgba(99,102,241,0.2)] transition-all duration-200"
              >
                <div>
                  <h2 className="font-display text-lg sm:text-xl font-bold leading-[1.4] text-[#0F1056]">
                    {job.role}
                  </h2>
                  <p className="mt-1 text-sm text-[#475569]">{job.loc}</p>
                </div>
                <button
                  type="button"
                  onClick={onApplyRole}
                  className="shrink-0 self-start sm:self-auto rounded-full bg-[#0F1056] px-5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#6366F1] transition-colors"
                >
                  Apply
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.section>
  )
}
