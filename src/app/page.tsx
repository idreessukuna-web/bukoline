import Link from 'next/link'

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-surface-1 flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-5 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gradient-violet glow-violet flex items-center justify-center">
            <span className="text-white font-bold text-sm">B</span>
          </div>
          <span className="text-text-primary font-semibold text-lg tracking-tight">
            Bukoline
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/auth/login" className="btn-ghost text-sm">
            Sign in
          </Link>
          <Link href="/auth/register" className="btn-primary text-sm py-2 px-4">
            Get started
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <div className="max-w-2xl mx-auto animate-fade-in">
          {/* Logo mark */}
          <div className="w-20 h-20 rounded-2xl gradient-violet glow-violet flex items-center justify-center mx-auto mb-8">
            <span className="text-white font-bold text-3xl">B</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
            <span className="text-gradient">Connect</span>
            <br />
            <span className="text-text-primary">Without Distance.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-text-secondary text-lg sm:text-xl mb-10 leading-relaxed max-w-lg mx-auto">
            Free voice and video calls with anyone, anywhere.
            No phone number needed — just your Bukoline ID.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/auth/register" className="btn-primary w-full sm:w-auto px-8 py-4 text-base">
              Create free account
            </Link>
            <Link href="/auth/login" className="btn-secondary w-full sm:w-auto px-8 py-4 text-base">
              Sign in
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-16 border-t border-border">
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              icon: '🎙️',
              title: 'Crystal clear audio',
              desc: 'High-quality voice calls over the internet, free.',
            },
            {
              icon: '📹',
              title: 'HD video calls',
              desc: 'Face-to-face conversations from any device.',
            },
            {
              icon: '🔒',
              title: 'Private & secure',
              desc: 'End-to-end encrypted signalling. We never record your calls.',
            },
          ].map((feature) => (
            <div key={feature.title} className="card-sm text-center">
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h3 className="text-text-primary font-semibold mb-2">{feature.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-6 border-t border-border text-center">
        <p className="text-text-muted text-sm">
          © {new Date().getFullYear()} Bukoline. Connect Without Distance.
        </p>
      </footer>
    </main>
  )
}
