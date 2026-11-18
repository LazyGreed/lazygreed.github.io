import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { EditorialContainer } from './EditorialContainer';

export function SiteFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: focus remains on mailto link cleanly without window.alert
      setCopied(false);
    }
  };

  const isInternalResume =
    siteConfig.links.resumeUrl && siteConfig.links.resumeUrl.startsWith('/');

  return (
    <footer className="mt-24 md:mt-36 border-t border-[#DCDDD5] bg-[#F7F7F2]">
      <EditorialContainer className="py-16 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#737775]">
              Contact & Correspondence
            </p>
            <h2 className="editorial-headline mt-5 font-sans text-4xl font-bold tracking-[-0.035em] text-[#17191B] sm:text-5xl lg:text-6xl leading-[0.98]">
              Let&apos;s make something{' '}
              <span className="font-serif italic font-normal text-[#485BFF]">
                worth understanding.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-8 lg:pl-8">
            <div className="space-y-4">
              <div className="border-b border-[#DCDDD5] pb-4">
                <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#737775]">
                  Direct Email
                </span>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-sans text-lg font-medium text-[#17191B] underline decoration-[#DCDDD5] underline-offset-4 transition-colors hover:text-[#485BFF] hover:decoration-[#485BFF]"
                  >
                    {siteConfig.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 border border-[#DCDDD5] px-2.5 py-1 font-mono text-[11px] text-[#737775] transition-colors hover:border-[#17191B] hover:text-[#17191B] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-[#485BFF]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {(siteConfig.links.telegram || siteConfig.links.x) && (
                <div className="border-b border-[#DCDDD5] pb-4">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#737775]">
                    Direct Channels
                  </span>
                  <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
                    {siteConfig.links.telegram && (
                      <a
                        href={siteConfig.links.telegram.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-1 text-sm font-medium text-[#17191B] hover:text-[#485BFF]"
                      >
                        <span>Telegram: {siteConfig.links.telegram.handle}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#737775] group-hover:text-[#485BFF]" aria-hidden="true" />
                      </a>
                    )}
                    {siteConfig.links.x && (
                      <a
                        href={siteConfig.links.x.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-1 text-sm font-medium text-[#17191B] hover:text-[#485BFF]"
                      >
                        <span>X: {siteConfig.links.x.handle}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#737775] group-hover:text-[#485BFF]" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 pt-1">
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#737775]">
                    Repositories
                  </span>
                  <div className="mt-2 flex flex-col gap-1.5">
                    <a
                      href={siteConfig.links.githubPrimary}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1 text-sm font-medium text-[#17191B] hover:text-[#485BFF]"
                    >
                      <span>GitHub (0x1d1e)</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#737775] group-hover:text-[#485BFF]" aria-hidden="true" />
                    </a>
                    {siteConfig.links.githubSecondary && (
                      <a
                        href={siteConfig.links.githubSecondary}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-1 text-sm font-medium text-[#17191B] hover:text-[#485BFF]"
                      >
                        <span>GitHub (LazyGreed)</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#737775] group-hover:text-[#485BFF]" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#737775]">
                    Profile & CV
                  </span>
                  <div className="mt-2 flex flex-col gap-1.5">
                    {siteConfig.links.linkedin ? (
                      <a
                        href={siteConfig.links.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-1 text-sm font-medium text-[#17191B] hover:text-[#485BFF]"
                      >
                        <span>LinkedIn</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#737775] group-hover:text-[#485BFF]" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        to="/about"
                        className="inline-flex items-center gap-1 text-sm font-medium text-[#17191B] hover:text-[#485BFF]"
                      >
                        <span>Research Profile</span>
                      </Link>
                    )}

                    {siteConfig.links.resumeUrl &&
                      (isInternalResume ? (
                        <Link
                          to={siteConfig.links.resumeUrl}
                          className="inline-flex items-center gap-1 text-sm font-medium text-[#17191B] hover:text-[#485BFF]"
                        >
                          <span>Résumé & Background</span>
                        </Link>
                      ) : (
                        <a
                          href={siteConfig.links.resumeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex items-center gap-1 text-sm font-medium text-[#17191B] hover:text-[#485BFF]"
                        >
                          <span>Résumé</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#737775] group-hover:text-[#485BFF]" aria-hidden="true" />
                        </a>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-[#DCDDD5] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-[#737775]">
            {siteConfig.colophon}
          </p>
          <div className="flex items-center gap-5 font-mono text-xs text-[#737775]">
            <Link to="/" className="hover:text-[#17191B]">Index</Link>
            <Link to="/work" className="hover:text-[#17191B]">Work</Link>
            <Link to="/notes" className="hover:text-[#17191B]">Notes</Link>
            <Link to="/about" className="hover:text-[#17191B]">About</Link>
          </div>
        </div>
      </EditorialContainer>
    </footer>
  );
}
