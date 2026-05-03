export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          API Security
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Detect When Your API Keys Are Compromised
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Deploy honeypot API keys for AWS, Stripe, and more. Get instant alerts the moment a leaked key is used — with breach source, timing, and geo data.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Monitoring — $49/mo
        </a>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">🪤</div>
            <h3 className="font-semibold text-white mb-1">Honeypot Keys</h3>
            <p className="text-sm text-[#8b949e]">Generate realistic decoy keys for AWS, Stripe, GitHub, and other popular services.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">⚡</div>
            <h3 className="font-semibold text-white mb-1">Real-Time Alerts</h3>
            <p className="text-sm text-[#8b949e]">Receive instant Slack, email, or webhook notifications the moment a key is triggered.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">🌍</div>
            <h3 className="font-semibold text-white mb-1">Breach Intelligence</h3>
            <p className="text-sm text-[#8b949e]">Track IP addresses, geographic origin, timestamps, and usage patterns of attackers.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <div className="text-sm text-[#58a6ff] uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$49</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Unlimited honeypot keys</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Real-time breach alerts</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Geo &amp; IP tracking dashboard</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Slack, email &amp; webhook alerts</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> AWS, Stripe, GitHub &amp; more</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> 30-day breach history</li>
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
          <p className="text-xs text-[#8b949e] mt-3">Cancel anytime. No contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How do honeypot API keys work?</h3>
            <p className="text-sm text-[#8b949e]">We generate realistic-looking but non-functional API keys that you embed in your codebase or config files. If an attacker steals and uses them, our monitoring webhooks fire instantly — alerting you before real damage is done.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Which services are supported?</h3>
            <p className="text-sm text-[#8b949e]">We support AWS, Stripe, GitHub, Twilio, SendGrid, and more. New integrations are added regularly based on customer requests.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Will this slow down my development workflow?</h3>
            <p className="text-sm text-[#8b949e]">Not at all. Setup takes under 5 minutes. You simply drop honeypot keys into your repos or CI configs alongside real keys — no code changes required.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} API Key Honeypot Monitor. All rights reserved.
      </footer>
    </main>
  )
}
