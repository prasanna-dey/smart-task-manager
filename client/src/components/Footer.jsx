export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <div className="flex items-center gap-2">
          <img src="/favicon.svg" alt="logo" className="h-6 w-6" />
          <span>
            © {new Date().getFullYear()} Smart Task Manager. All rights reserved.
          </span>
        </div>
        <div className="flex items-center gap-5">
          <span>Built with MERN + Generative AI</span>
          <a
            href="https://github.com/prasanna-dey/smart-task-manager"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-indigo-600 hover:text-indigo-700"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}