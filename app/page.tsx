"use client"
import { useState } from 'react'

export default function Home() {
  const services = [
    { icon: "🎨", title: "UI/UX Design", desc: "Beautiful, intuitive interfaces that convert visitors into customers." },
    { icon: "⚡", title: "Web Development", desc: "Fast, responsive websites built with modern technologies like Next.js." },
    { icon: "📱", title: "Mobile-First", desc: "Every site we build looks perfect on phones, tablets, and desktops." },
    { icon: "🚀", title: "SEO Optimized", desc: "Built for search engines from day one — get found by your customers." },
    { icon: "🛒", title: "E-Commerce", desc: "Online stores that drive sales with smooth checkout experiences." },
    { icon: "🔧", title: "Maintenance", desc: "Ongoing support and updates so your site always runs at its best." },
  ];

  const projects = [
    {
      title: "Lumière Restaurant",
      tag: "Restaurant & Dining",
      desc: "Luxury fine dining website with reservation system and full menu showcase.",
      color: "from-amber-900 to-black",
      img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
    },
    {
      title: "FitTrack Pro",
      tag: "Health & Fitness",
      desc: "SaaS fitness platform with dashboard, workout tracking, and subscription plans.",
      color: "from-blue-900 to-slate-900",
      img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    },
    {
      title: "Nova Agency",
      tag: "Creative Agency",
      desc: "Bold agency portfolio with animated sections and client case studies.",
      color: "from-violet-900 to-black",
      img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
    },
  ];

  const stats = [
    { value: "50+", label: "Projects Delivered" },
    { value: "98%", label: "Client Satisfaction" },
    { value: "3 Days", label: "Average Delivery" },
    { value: "24/7", label: "Support" },
  ];

  const [form, setForm] = useState({ name: '', email: '', service: '', budget: '', description: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setMessage('Message sent! I will get back to you within 24 hours.')
        setForm({ name: '', email: '', service: '', budget: '', description: '' })
      } else {
        setStatus('error')
        setMessage('Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setMessage('Something went wrong. Please try again.')
    }
  }

  const faqs = [
    { q: "How long does a website take?", a: "Most landing pages are delivered in 3–5 days. Full multi-page sites take 7–14 days depending on complexity." },
    { q: "Do you provide the source code?", a: "Yes — you get full ownership of all source files upon final payment." },
    { q: "Can you redesign my existing site?", a: "Absolutely. Send me your current site and I'll provide a free audit with improvement suggestions." },
    { q: "What if I need revisions?", a: "Every package includes at least 3 rounds of revisions until you're 100% happy." },
  ];

  return (
    <div className="bg-white text-[#0f0f0f]">

      {/* NAV */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">N</span>
            </div>
            <span className="font-bold text-lg tracking-tight">NovaBuild</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm text-gray-500">
            <a href="#services" className="hover:text-violet-600 transition-colors">Services</a>
            <a href="#work" className="hover:text-violet-600 transition-colors">Work</a>
            <a href="#faq" className="hover:text-violet-600 transition-colors">FAQ</a>
            <a href="#contact" className="hover:text-violet-600 transition-colors">Contact</a>
          </div>
          <a href="#contact" className="bg-violet-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-violet-700 transition-colors">
            Hire Me
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex items-center pt-20 px-6 bg-gradient-to-br from-white via-violet-50/30 to-white">
        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-violet-50 border border-violet-100 text-violet-700 text-xs font-medium px-3 py-1.5 rounded-full mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              Available for new projects
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-none mb-6">
              We Build
              <span className="text-violet-600"> Websites</span>
              <br />That Convert.
            </h1>
            <p className="text-gray-500 text-xl leading-relaxed mb-8 max-w-lg">
              Fast, beautiful, and results-driven websites for businesses, startups, and creators. Delivered in days, not weeks.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="bg-violet-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-violet-700 transition-colors text-center">
                Start a Project →
              </a>
              <a href="#work" className="border border-gray-200 text-gray-700 px-8 py-4 rounded-full font-semibold hover:border-violet-300 hover:text-violet-600 transition-colors text-center">
                View Our Work
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-violet-600 to-indigo-700 rounded-3xl p-8 text-white shadow-2xl shadow-violet-200">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                <div className="ml-4 bg-white/20 rounded-md px-3 py-1 text-xs text-white/70 flex-1">novabuild.vercel.app</div>
              </div>
              <div className="space-y-3">
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-xs text-white/50 mb-1">Hero Section</div>
                  <div className="h-2 bg-white/30 rounded w-3/4 mb-2"></div>
                  <div className="h-2 bg-white/20 rounded w-1/2"></div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/10 rounded-xl p-4">
                    <div className="text-2xl font-bold">98%</div>
                    <div className="text-white/60 text-xs">Satisfaction</div>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4">
                    <div className="text-2xl font-bold">50+</div>
                    <div className="text-white/60 text-xs">Projects</div>
                  </div>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-xs text-white/50 mb-2">Services</div>
                  <div className="flex gap-2 flex-wrap">
                    {["Design", "Dev", "SEO", "E-commerce"].map(t => (
                      <span key={t} className="bg-white/20 text-white/80 text-xs px-2 py-1 rounded-full">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-amber-400 rounded-2xl -z-10 opacity-60"></div>
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-violet-300 rounded-xl -z-10 opacity-40"></div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-[#0f0f0f] py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-4xl font-bold text-violet-400 mb-2">{s.value}</div>
              <div className="text-gray-400 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-violet-600 text-sm font-semibold tracking-widest uppercase mb-3">What We Do</p>
            <h2 className="text-4xl md:text-5xl font-bold">Services That Drive Results</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((s) => (
              <div key={s.title} className="border border-gray-100 rounded-2xl p-8 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-50 transition-all group">
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-violet-600 transition-colors">{s.title}</h3>
                <p className="text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="bg-gray-50 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-violet-600 text-sm font-semibold tracking-widest uppercase mb-3">Portfolio</p>
            <h2 className="text-4xl md:text-5xl font-bold">Recent Projects</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((p) => (
              <div key={p.title} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow group">
                <div className="h-48 overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="text-violet-600 text-xs font-semibold tracking-widest uppercase">{p.tag}</span>
                  <h3 className="text-xl font-bold mt-2 mb-2">{p.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-violet-600 text-sm font-semibold tracking-widest uppercase mb-3">How It Works</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-16">Simple 4-Step Process</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Brief", desc: "Tell us about your project, goals, and timeline." },
              { step: "02", title: "Design", desc: "We create a mockup for your approval before coding." },
              { step: "03", title: "Build", desc: "Full development with daily progress updates." },
              { step: "04", title: "Launch", desc: "We deploy your site and hand over all source files." },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="text-5xl font-bold text-violet-100 mb-3">{item.step}</div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-gray-50 py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-violet-600 text-sm font-semibold tracking-widest uppercase mb-3">FAQ</p>
            <h2 className="text-4xl font-bold">Common Questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="font-bold text-lg mb-2">{faq.q}</h3>
                <p className="text-gray-500 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-violet-600 text-sm font-semibold tracking-widest uppercase mb-3">Get In Touch</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Let's Build Something Great</h2>
            <p className="text-gray-500">Fill out the form and I'll get back to you within 24 hours.</p>
          </div>
          {status === 'success' ? (
            <div className="border border-violet-200 bg-violet-50 rounded-2xl p-8 text-center">
              <div className="text-4xl mb-4">✓</div>
              <h3 className="text-xl font-bold text-violet-600 mb-2">Message Sent!</h3>
              <p className="text-gray-500">{message}</p>
              <button onClick={() => setStatus('idle')} className="mt-6 bg-violet-600 text-white px-6 py-2 rounded-full text-sm hover:bg-violet-700 transition-colors">
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your Name" required className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-violet-400 transition-colors w-full" />
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email Address" required className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-violet-400 transition-colors w-full" />
              </div>
              <select name="service" value={form.service} onChange={handleChange} className="border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-500 focus:outline-none focus:border-violet-400 transition-colors w-full bg-white">
                <option value="">What do you need?</option>
                <option>Landing Page</option>
                <option>Multi-page Website</option>
                <option>E-Commerce Store</option>
                <option>Website Redesign</option>
              </select>
              <input type="text" name="budget" value={form.budget} onChange={handleChange} placeholder="Budget Range (e.g. $200–$500)" className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-violet-400 transition-colors w-full" />
              <textarea rows={4} name="description" value={form.description} onChange={handleChange} placeholder="Describe your project..." required className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-violet-400 transition-colors w-full resize-none" />
              {status === 'error' && <p className="text-red-500 text-sm text-center">{message}</p>}
              <button type="submit" disabled={status === 'loading'} className="w-full bg-violet-600 text-white py-4 rounded-xl font-semibold hover:bg-violet-700 transition-colors disabled:opacity-50">
                {status === 'loading' ? 'Sending...' : 'Send Message →'}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0f0f0f] text-gray-400 py-12 px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">N</span>
          </div>
          <span className="font-bold text-white text-lg">NovaBuild</span>
        </div>
        <p className="text-gray-500 text-sm mb-2">Building beautiful websites for businesses worldwide.</p>
        <p className="text-gray-600 text-xs mt-6">© 2026 NovaBuild. All rights reserved.</p>
      </footer>

    </div>
  );
}
