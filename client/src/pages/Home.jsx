import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 0.61, 0.36, 1], delay },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut', delay },
  }),
};

const Home = ({ isAuthenticated }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* Gradient hero background */}
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <div className="absolute -top-32 -left-32 h-72 w-72 rounded-full bg-indigo-500 blur-3xl" />
          <div className="absolute top-40 -right-20 h-72 w-72 rounded-full bg-fuchsia-500 blur-3xl" />
          <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-sky-500 blur-3xl" />
        </div>

        {/* Hero */}
        <motion.section
          className="relative cw-shell pt-16 pb-16 md:pb-24"
          initial="hidden"
          animate="visible"
          variants={fadeIn}
        >
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <motion.div variants={fadeInUp} custom={0.05}>
              <span className="cw-chip inline-flex items-center px-3 py-1 text-xs font-medium text-indigo-100">
                Smarter cashback • CardWise AI
              </span>
              <h1 className="font-display mt-5 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight">
                Maximize{' '}
                <span className="cw-gradient-text">
                  every swipe
                </span>
                .
              </h1>
              <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-xl">
                CardWise AI helps you pick the best credit card for every purchase,
                so you never leave cashback, miles, or rewards on the table again.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to={isAuthenticated ? '/dashboard' : '/register'}
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-500/30 hover:scale-[1.02] active:scale-[0.99] transition-transform"
                >
                  Get started
                </Link>
                <Link
                  to={isAuthenticated ? '/dashboard' : '/login'}
                  className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/60 px-5 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800/80 hover:border-slate-500 transition-colors"
                >
                  Learn more
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>Built for the Future</span>
                </div>
                <span>Secure JWT auth · MongoDB insights · Realtime savings</span>
              </div>
            </motion.div>

            <motion.div
              className="md:pl-6"
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              custom={0.15}
            >
              <div className="cw-glass p-4 sm:p-6 space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Live savings preview</span>
                  <span className="rounded-full bg-emerald-500/10 text-emerald-300 px-2 py-0.5">
                    Demo
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div className="cw-card-soft px-3 py-3 flex flex-col gap-1">
                    <span className="text-slate-400">This month</span>
                    <span className="text-lg font-semibold text-slate-50">
                      ₹1,420
                    </span>
                    <span className="text-emerald-300">+18% vs last month</span>
                  </div>
                  <div className="cw-card-soft px-3 py-3 flex flex-col gap-1">
                    <span className="text-slate-400">Best card</span>
                    <span className="text-sm font-semibold text-slate-50">
                      Nova Groceries Plus
                    </span>
                    <span className="text-slate-400">5% groceries cashback</span>
                  </div>
                  <div className="cw-card-soft px-3 py-3 flex flex-col gap-1">
                    <span className="text-slate-400">Missed savings</span>
                    <span className="text-lg font-semibold text-fuchsia-300">
                      ₹630
                    </span>
                    <span className="text-slate-400">by using wrong cards</span>
                  </div>
                </div>

                <div className="rounded-2xl bg-gradient-to-r from-indigo-500/10 via-fuchsia-500/10 to-sky-500/10 border border-slate-800 px-4 py-3 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="text-slate-300">
                      “CardWise tells me exactly which card to pull out. No more
                      guessing.”
                    </div>
                    <div className="mt-1 text-slate-500">Product designer · Early user</div>
                  </div>
                  <div className="hidden sm:flex flex-col items-end">
                    <span className="text-emerald-300 font-medium">Up to 2–5x</span>
                    <span className="text-slate-500">better rewards utilisation</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>
      </div>

      {/* Problem section */}
      <motion.section
        className="cw-shell cw-section-lg"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        custom={0.05}
      >
        <div className="max-w-2xl">
          <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight">
            The cashback problem
          </h2>
          <p className="mt-3 text-sm text-slate-300">
            You have multiple cards, each with its own categories, caps, and
            exclusions. In the moment at checkout, it&apos;s almost impossible to
            remember which one actually gives you the best return.
          </p>
        </div>

        <div className="mt-6 grid md:grid-cols-3 gap-4">
          {[
            {
              title: 'Guesswork at checkout',
              body: 'Most of us just tap the card we used last time, not the one that pays the most.',
            },
            {
              title: 'Hidden caps & rules',
              body: 'Cashback caps, bonus categories, and fine print make it hard to calculate value on the fly.',
            },
            {
              title: 'Money left on the table',
              body: 'Small missed optimisations compound into thousands of rupees in lost rewards every year.',
            },
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              className="cw-card-soft px-4 py-4 text-sm hover:-translate-y-1 hover:border-indigo-400/70 hover:shadow-xl hover:shadow-black/60 transition-all"
              variants={fadeInUp}
              custom={0.1 + idx * 0.05}
            >
              <h3 className="text-slate-100 font-medium mb-1.5">
                {item.title}
              </h3>
              <p className="text-slate-400 text-xs">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* How it works */}
      <motion.section
        className="cw-shell cw-section-lg"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        custom={0.05}
      >
        <div className="flex items-baseline justify-between gap-3 flex-wrap">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight">
              How CardWise AI works
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              A simple 3-step flow built for everyday use.
            </p>
          </div>
        </div>

        <div className="mt-6 grid md:grid-cols-3 gap-4">
          {[
            {
              step: '01',
              title: 'Add your cards',
              body: 'Securely add the cards you actually use, along with their cashback categories and caps.',
            },
            {
              step: '02',
              title: 'Enter a purchase',
              body: 'Tell CardWise where you\'re paying and how much – groceries, flights, dining, or anything else.',
            },
            {
              step: '03',
              title: 'Get the best card',
              body: 'We instantly compute expected savings across all cards and tell you which one to tap.',
            },
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              className="relative cw-card-soft px-4 py-5 text-sm overflow-hidden group hover:-translate-y-1 hover:border-indigo-400/70 hover:shadow-xl hover:shadow-black/60 transition-all"
              variants={fadeInUp}
              custom={0.1 + idx * 0.05}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-indigo-500/10 via-fuchsia-500/5 to-sky-500/10" />
              <div className="relative flex items-start gap-3">
                <div className="h-7 w-7 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-[10px] font-medium text-slate-300">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-slate-100 font-medium mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 text-xs">{item.body}</p>
                </div>
              </div>
              <div className="relative mt-3 text-xs text-slate-500">
                {idx === 0 && 'Takes under a minute to set up your first profile.'}
                {idx === 1 && 'No bank connections required – just the numbers that matter.'}
                {idx === 2 && 'CardWise also logs savings so you can see progress in the dashboard.'}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Features */}
      <motion.section
        className="cw-shell cw-section-lg"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        custom={0.05}
      >
        <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight mb-4">
          Designed for modern cardholders
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          {[
            {
              icon: '⚡',
              title: 'Real-time recommendations',
              body: 'See the best card for each transaction in seconds, on web or mobile.',
            },
            {
              icon: '🧠',
              title: 'Lightweight intelligence',
              body: 'Simple math-based insights  ',
            },
            {
              icon: '🔒',
              title: 'Secure by default',
              body: 'JWT auth, hashed passwords, and user-scoped data keep your setup isolated.',
            },
            {
              icon: '📊',
              title: 'Savings analytics',
              body: 'Track average savings per category and estimate yearly upside.',
            },
            {
              icon: '🧩',
              title: 'MERN friendly',
              body: 'Clean Express, MongoDB, and React stack that\'s easy to extend.',
            },
            {
              icon: '🚀',
              title: 'Furture-ready',
              body: 'Optimised for demos – seed data, dashboards, and flows that just work.',
            },
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              className="cw-card-soft px-4 py-4 flex gap-3 hover:-translate-y-1 hover:border-indigo-400/70 hover:shadow-xl hover:shadow-black/60 transition-all"
              variants={fadeInUp}
              custom={0.08 + idx * 0.04}
            >
              <div className="mt-1 h-8 w-8 flex items-center justify-center rounded-xl bg-slate-950 border border-slate-700 text-lg">
                <span>{item.icon}</span>
              </div>
              <div>
                <h3 className="text-slate-100 font-medium mb-1">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-xs">{item.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA */}
      <motion.section
        className="cw-shell cw-section-lg"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        custom={0.05}
      >
        <motion.div
          className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-r from-indigo-600/40 via-fuchsia-500/30 to-sky-500/30 px-5 py-7 md:px-8 md:py-9"
          variants={fadeInUp}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#ffffff20,_transparent_55%)] opacity-40" />
          <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight">
                Ready to stop guessing your cashback?
              </h2>
              <p className="mt-2 text-sm text-slate-100 max-w-xl">
                Create a free account, add your cards, and let CardWise AI guide every
                swipe.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to={isAuthenticated ? '/dashboard' : '/register'}
                className="inline-flex items-center justify-center rounded-full bg-slate-950/90 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-900 transition-colors shadow-lg shadow-slate-950/40"
              >
                {isAuthenticated ? 'Open dashboard' : 'Create free account'}
              </Link>
              {!isAuthenticated && (
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center rounded-full border border-slate-200/60 px-5 py-2.5 text-sm font-medium text-slate-50 hover:bg-slate-950/40 transition-colors"
                >
                  Sign in
                </Link>
              )}
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-4 mt-4">
        <div className="cw-shell flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>© {new Date().getFullYear()} CardWise AI. Built for developers.</div>
          <div className="flex gap-3">
            <span>Made with MERN</span>
            <span className="hidden sm:inline">·</span>
            
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;

