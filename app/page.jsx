import Link from "next/link";
import { Introduction } from "./introduction";

function WorkTicker() {
  return (
    <Link
      href="/work"
      aria-label="View work"
      className="flex shrink-0 justify-center overflow-hidden hover:opacity-100"
    >
      <span aria-hidden="true" className="work-ticker flex shrink-0">
        {[0, 1, 2, 3].map(copy => (
          <span key={copy} className="flex gap-3 px-1.5 md:gap-6 md:px-3">
            {Array.from({ length: 6 }, (_, i) => (
              <span key={i} className="aspect-5/3 w-[250px] shrink-0 bg-placeholder md:w-[500px]" />
            ))}
          </span>
        ))}
      </span>
    </Link>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <Introduction />
      <WorkTicker />
    </div>
  );
}
