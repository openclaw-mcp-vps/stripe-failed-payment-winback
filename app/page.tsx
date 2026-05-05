export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Stripe Payment Recovery
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-5">
          Automatically retry failed payments with{' '}
          <span className="text-[#58a6ff]">smart timing</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          PayRetry monitors your Stripe webhooks, uses ML to find the optimal retry window, and sends personalized recovery emails — so you stop losing revenue to failed payments.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start Recovering Revenue
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base"
          >
            Learn More
          </a>
        </div>
        <p className="mt-5 text-sm text-[#8b949e]">Used by SaaS companies recovering up to 30% of failed payments</p>
      </section>

      {/* Stats bar */}
      <section className="border-y border-[#21262d] bg-[#161b22] py-8">
        <div className="max-w-3xl mx-auto px-6 grid grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-2xl font-bold text-[#58a6ff]">30%</div>
            <div className="text-xs text-[#8b949e] mt-1">Avg revenue recovered</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#58a6ff]">ML</div>
            <div className="text-xs text-[#8b949e] mt-1">Optimized retry timing</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#58a6ff]">Auto</div>
            <div className="text-xs text-[#8b949e] mt-1">Personalized emails</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Simple, flat pricing</h2>
        <p className="text-[#8b949e] mb-10">One plan. Everything included.</p>
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-3">Pro Plan</div>
          <div className="flex items-end justify-center gap-1 mb-2">
            <span className="text-5xl font-bold text-white">$16</span>
            <span className="text-[#8b949e] mb-2">/mo</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-6">Cancel anytime. No hidden fees.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Stripe webhook monitoring',
              'ML-optimized retry scheduling',
              'Personalized recovery emails',
              'Real-time recovery dashboard',
              'Unlimited failed payment retries',
              'Email support'
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-base"
          >
            Get Started — $16/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently asked questions</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the ML retry timing work?</h3>
            <p className="text-[#8b949e] text-sm">Our algorithm analyzes historical payment failure patterns across card types, banks, and failure reasons to predict the optimal time to retry — maximizing your recovery rate without annoying customers.</p>
          </div>
          <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Do I need to change my Stripe setup?</h3>
            <p className="text-[#8b949e] text-sm">No. You simply add our webhook endpoint to your Stripe dashboard. PayRetry handles everything else — monitoring, retrying, and emailing — without touching your existing integration.</p>
          </div>
          <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What types of payment failures does it handle?</h3>
            <p className="text-[#8b949e] text-sm">PayRetry handles all common Stripe failure codes: insufficient funds, expired cards, do-not-honor declines, and more. Each failure type gets a tailored retry strategy and email message.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-xs text-[#8b949e]">
        © {new Date().getFullYear()} PayRetry. Built for SaaS companies that care about revenue.
      </footer>
    </main>
  )
}
