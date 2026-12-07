import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  return (
    <main className="min-h-screen bg-surface-1 flex flex-col">
      {/* Top navigation */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-border bg-surface-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gradient-violet glow-violet flex items-center justify-center">
            <span className="text-white font-bold text-sm">B</span>
          </div>
          <span className="text-text-primary font-semibold text-lg tracking-tight">
            Bukoline
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-success"></div>
            <span className="text-text-secondary text-sm truncate max-w-[140px]">
              {user.email}
            </span>
          </div>
          <form action="/auth/signout" method="POST">
            <button
              type="submit"
              className="btn-ghost text-sm"
            >
              Sign out
            </button>
          </form>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 px-6 py-8 max-w-4xl mx-auto w-full">
        {/* Welcome */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-2xl font-bold text-text-primary mb-1">
            Good to see you 👋
          </h1>
          <p className="text-text-secondary text-sm">
            Bukoline is setting up your account. More features coming soon.
          </p>
        </div>

        {/* Status cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Contacts', value: '0', icon: '👥' },
            { label: 'Recent calls', value: '0', icon: '📞' },
            { label: 'Missed calls', value: '0', icon: '📵' },
          ].map((stat) => (
            <div key={stat.label} className="card-sm flex items-center gap-4">
              <span className="text-2xl">{stat.icon}</span>
              <div>
                <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
                <p className="text-text-secondary text-xs">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Coming soon panels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              title: 'Find contacts',
              desc: 'Search for people by username or Bukoline ID.',
              icon: '🔍',
              status: 'Milestone 2',
            },
            {
              title: 'Start a call',
              desc: 'Make free voice and video calls to your contacts.',
              icon: '📹',
              status: 'Milestone 3',
            },
            {
              title: 'Call history',
              desc: 'View your past incoming and outgoing calls.',
              icon: '📋',
              status: 'Milestone 4',
            },
            {
              title: 'Profile settings',
              desc: 'Set your username, Bukoline ID and profile photo.',
              icon: '⚙️',
              status: 'Milestone 2',
            },
          ].map((panel) => (
            <div key={panel.title} className="card flex items-start gap-4 opacity-60">
              <span className="text-2xl mt-0.5">{panel.icon}</span>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-text-primary font-semibold text-sm">{panel.title}</h3>
                  <span className="badge bg-surface-3 text-text-muted text-xs">
                    {panel.status}
                  </span>
                </div>
                <p className="text-text-secondary text-xs leading-relaxed">{panel.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile bottom navigation placeholder */}
      <nav className="sm:hidden border-t border-border bg-surface-2 px-6 py-3 safe-bottom">
        <div className="flex items-center justify-around">
          {[
            { icon: '🏠', label: 'Home' },
            { icon: '👥', label: 'Contacts' },
            { icon: '📞', label: 'Calls' },
            { icon: '⚙️', label: 'Settings' },
          ].map((item) => (
            <button
              key={item.label}
              className="flex flex-col items-center gap-1 text-text-muted"
              disabled
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-xs">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </main>
  )
}
