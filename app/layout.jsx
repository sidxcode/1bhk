import "@fontsource/ibm-plex-sans/latin-500.css";
import "@fontsource-variable/source-serif-4/wght.css";
import "./globals.css";
import Navigation from "./navigation";

export const metadata = { title: "1bhk — Siddharth" };

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#d8d8d8] p-3 text-[#303030]">
        <div className="flex h-[calc(100dvh-24px)] flex-col overflow-hidden rounded-xl bg-[#fffffa] pt-10 pb-10 has-[.work-ticker]:pb-0">
          <Navigation />
          <main className="-mt-[106px] min-h-0 flex-1 pt-[106px] sm:-mt-[67px] sm:pt-[67px] overflow-y-auto [scrollbar-width:none]">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
