import Logo from "@/components/ui/Logo";
export default function Footer() {
  return (
    <>
      <footer className="bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-8 sm:flex-row sm:px-8 lg:px-10">
          <a href="#" className="shrink-0">
            <Logo />
          </a>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href="/privacy-policy"
              className="text-xs font-medium text-slate-500 transition hover:text-emerald-700"
            >
              Privacy Policy
            </a>
            <p className="text-center text-xs text-slate-400">
              © {new Date().getFullYear()} MedPuls. All rights reserved.
            </p>
          </div>
        </div>

        {/*
          SOCIAL LINKS — DISABLED FOR NOW

          <div className="social-links">
            <a href="YOUR_FACEBOOK_URL">Facebook</a>
            <a href="YOUR_INSTAGRAM_URL">Instagram</a>
            <a href="YOUR_LINKEDIN_URL">LinkedIn</a>
          </div>
        */}
      </footer>
    </>
  );
}
