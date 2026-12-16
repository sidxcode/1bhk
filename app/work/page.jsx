function Project() {
  return (
    <article className="space-y-3">
      <div className="aspect-5/3 bg-placeholder" />
      <ul className="flex flex-col items-start gap-1 text-[#707070]">
        {["Shopify Development", "Web Design"].map(tag => (
          <li key={tag} className="rounded bg-[#e9e9e9] px-2 py-1">{tag}</li>
        ))}
      </ul>
      <div className="flex max-w-[318px] flex-wrap items-center justify-between gap-2">
        <h2 className="prose-text">Jagdish Store</h2>
        <a className="label-text min-w-[122px] text-center bg-[#f7941d] py-1 text-black" href="https://jagdishstore.com/">Visit Website</a>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section data-work aria-label="Work" className="grid grid-cols-1 gap-6 px-6 pt-[39px] pb-10 sm:grid-cols-2 md:gap-y-20 md:pt-16 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 12 }, (_, i) => <Project key={i} />)}
    </section>
  );
}
