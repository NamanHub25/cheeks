import { ArrowUp, Heart } from "lucide-react";

function Footer() {
  return (
    <footer className="border-t border-espresso/10 bg-[#FFFBF7] pb-28 pt-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">

        <div className="flex flex-wrap items-center justify-between gap-8">

          <div>
            <a
              href="#about"
              className="font-heading text-4xl font-bold tracking-tighter"
            >
              Cheeks
              <span className="text-terracotta">.</span>
            </a>

            <p className="mt-2 font-mono text-xs text-muted-brown">
              CODE. COFFEE. CURIOSITY.
            </p>
          </div>

          <a
            href="#about"
            className="flex items-center gap-2 rounded-full border border-espresso/20 px-5 py-3 text-sm transition-colors hover:bg-peach"
          >
            Back to top
            <ArrowUp size={16} />
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-espresso/10 pt-6">

          <p className="text-xs text-muted-brown">
            © {new Date().getFullYear()} Naman Mehrotra.
            All rights reserved.
          </p>

          <p className="flex items-center gap-2 text-xs text-muted-brown">
            Made with
            <Heart
              size={13}
              className="fill-terracotta text-terracotta"
            />
            and a little too much coffee.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;