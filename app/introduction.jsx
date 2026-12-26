const studioUrl = "https://www.instagram.com/caninestudio/";

export function Bio() {
  return (
    <div className="space-y-5">
      <p>Siddharth is a design generalist working across product, brand and web with early-stage teams.</p>
      <p>Currently design + building <a href={studioUrl} className="underline underline-offset-4">@caninestudio</a></p>
    </div>
  );
}

export function ProfileLocation({ className }) {
  return (
    <p className={className}>Based out of Bengaluru, India.<br />Background of BTECH in CS</p>
  );
}

export function ContactLinks() {
  return (
    <div className="flex flex-wrap gap-6 text-sm underline underline-offset-4">
      <a href="mailto:">Email</a>
      <a href="https://www.instagram.com/">Instagram</a>
      <a href="https://x.com/">X/Twitter</a>
    </div>
  );
}
