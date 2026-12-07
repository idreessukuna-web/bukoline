import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-surface-1 flex flex-col items-center justify-center px-4">
      <div className="text-center animate-fade-in">
        <div className="w-16 h-16 rounded-2xl gradient-violet glow-violet flex items-center justify-center mx-auto mb-6">
          <span className="text-white font-bold text-2xl">B</span>
        </div>
        <h1 className="text-6xl font-bold text-text-primary mb-2">404</h1>
        <p className="text-text-secondary mb-8">
          This page doesn&apos;t exist.
        </p>
        <Link href="/" className="btn-primary">
          Go home
        </Link>
      </div>
    </main>
  )
}
