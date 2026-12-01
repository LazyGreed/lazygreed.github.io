import { ArrowUpRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialContainer } from '../components/EditorialContainer';
import { aboutData } from '../data/about';
import { siteConfig } from '../data/siteConfig';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About"
        description="Machine learning engineering, research interests, evidence-led principles, and contact details."
        path="/about"
      />

      <article className="pt-12 pb-20 md:pt-20 md:pb-28">
        <EditorialContainer>
          {/* Monumental Intro */}
          <header className="border-b border-[#DCDDD5] pb-12 md:pb-16">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#656A67]">
              04 / ABOUT &amp; RESEARCH
            </p>
            <h1 className="editorial-headline mt-5 max-w-[16ch] font-sans text-4xl font-bold tracking-[-0.04em] text-[#17191B] sm:text-6xl lg:text-7xl leading-[0.96]">
              {aboutData.headline}
            </h1>
            <p className="article-prose mt-7 max-w-[65ch] text-lg sm:text-xl leading-[1.65] text-[#17191B]">
              {aboutData.intro}
            </p>
          </header>

          {/* What I explore */}
          <section className="py-14 md:py-20 border-b border-[#DCDDD5]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-[#656A67]">
                  What I Explore
                </h2>
                <p className="mt-3 font-serif italic text-2xl text-[#17191B]">
                  The real-world problems and research questions behind my work.
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
                {aboutData.explorationAreas.map((area, idx) => (
                  <div key={area.title} className="border-t border-[#DCDDD5] pt-4">
                    <span className="font-mono text-xs text-[#485BFF]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-2 font-sans text-lg font-semibold text-[#17191B]">
                      {area.title}
                    </h3>
                    <p className="article-prose mt-2 text-sm sm:text-base leading-[1.6] text-[#656A67]">
                      {area.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Selected Experience and Background (Editable Structure) */}
          <section id="background" className="scroll-mt-24 py-14 md:py-20 border-b border-[#DCDDD5]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-[#656A67]">
                  Background &amp; Experience
                </h2>
                <p className="article-prose mt-3 text-sm leading-[1.6] text-[#656A67]">
                  {aboutData.backgroundIntro}
                </p>
                {/*<a
                  href="/Kosal_Seng_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 border border-[#17191B] px-4 py-2.5 font-mono text-xs text-[#17191B] hover:border-[#485BFF] hover:text-[#485BFF] transition-colors"
                >
                  <span>Résumé (PDF)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>*/}
              </div>

              <div className="lg:col-span-8 divide-y divide-[#DCDDD5] border-t border-b border-[#DCDDD5]">
                {aboutData.experience.map((entry) => (
                  <div key={entry.title} className="py-6 grid grid-cols-1 gap-3 sm:grid-cols-12">
                    <div className="sm:col-span-3 font-mono text-xs text-[#656A67]">
                      {entry.period}
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="font-sans text-lg font-semibold text-[#17191B]">
                        {entry.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-[#485BFF]">
                        {entry.context}
                      </p>
                      <p className="article-prose mt-2.5 text-sm sm:text-base leading-[1.6] text-[#656A67]">
                        {entry.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Tools and Capabilities */}
          <section className="py-14 md:py-20 border-b border-[#DCDDD5]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-[#656A67]">
                  Research Principles
                </h2>
                <p className="article-prose mt-3 text-sm leading-[1.6] text-[#656A67]">
                  How I decide what to build, how to test it fairly, and when a result is strong enough to use.
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 gap-8 md:grid-cols-3">
                {aboutData.researchPrinciples.map((group) => (
                  <div key={group.label} className="border-t border-[#DCDDD5] pt-4">
                    <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[#17191B]">
                      {group.label}
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-[#656A67]">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Direct Contact */}
          <section className="pt-14 md:pt-20">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-[#656A67]">
                  Direct Channels
                </h2>
              </div>
              <div className="lg:col-span-8 flex flex-wrap gap-x-8 gap-y-4">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-1.5 font-sans text-base font-semibold text-[#17191B] underline decoration-[#485BFF] underline-offset-4 hover:text-[#485BFF]"
                >
                  <span>{siteConfig.email}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                {siteConfig.links.telegram && (
                  <a
                    href={siteConfig.links.telegram.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-sans text-base font-semibold text-[#17191B] hover:text-[#485BFF]"
                  >
                    <span>Telegram ({siteConfig.links.telegram.handle})</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {siteConfig.links.x && (
                  <a
                    href={siteConfig.links.x.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-sans text-base font-semibold text-[#17191B] hover:text-[#485BFF]"
                  >
                    <span>X ({siteConfig.links.x.handle})</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                <a
                  href={siteConfig.links.githubPrimary}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-sans text-base font-semibold text-[#17191B] hover:text-[#485BFF]"
                >
                  <span>GitHub (0x1d1e)</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                {siteConfig.links.githubSecondary && (
                  <a
                    href={siteConfig.links.githubSecondary}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-sans text-base font-semibold text-[#17191B] hover:text-[#485BFF]"
                  >
                    <span>GitHub (LazyGreed)</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </section>
        </EditorialContainer>
      </article>
    </>
  );
}
