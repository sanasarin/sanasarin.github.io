import { profile } from '../data/profile'

export function Footer() {
  return (
    <footer className="border-t border-ink/10 px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 font-mono text-xs text-ink/45 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p title="My motto" className="text-ink/35 transition-colors hover:text-mint">
          while (!(succeed = try()));
        </p>
        <a href="#top" className="transition-colors hover:text-mint">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
