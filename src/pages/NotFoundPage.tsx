import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialContainer } from '../components/EditorialContainer';

export function NotFoundPage() {
  return (
    <>
      <SeoHead title="Entry Not Found" description="The requested page could not be located." />
      <section className="py-24 md:py-36">
        <EditorialContainer>
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#485BFF]">
            404 / UNINDEXED ROUTE
          </p>
          <h1 className="mt-4 font-sans text-4xl sm:text-6xl font-bold tracking-[-0.035em] text-[#17191B]">
            Entry not found.
          </h1>
          <p className="mt-4 max-w-[52ch] text-base sm:text-lg text-[#737775]">
            The requested case study, field note, or route does not exist in this notebook index.
          </p>
          <div className="mt-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 border border-[#17191B] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.08em] text-[#17191B] hover:border-[#485BFF] hover:text-[#485BFF] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Return to Index</span>
            </Link>
          </div>
        </EditorialContainer>
      </section>
    </>
  );
}
