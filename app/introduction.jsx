import Link from "next/link";

export function Introduction() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-20 px-6 py-10 text-center text-[#494949]">
      <div className="prose-text max-w-[470px] space-y-6 [&_a]:text-[#303030] [&_a]:underline">
        <h1 className="sm:indent-[-4px]"><Link href="/about">Siddharth</Link> is a design generalist working across product, brand and web with early-stage teams.</h1>
        <p>Currently design + building <a href="https://www.instagram.com/caninestudio/">@caninestudio</a></p>
      </div>
      <div className="label-text flex flex-col gap-6 underline underline-offset-2 sm:flex-row">
        <a href="mailto:">Email</a>
        <a href="https://www.instagram.com/">Instagram</a>
        <a href="https://x.com/">X/Twitter</a>
      </div>
    </section>
  );
}

