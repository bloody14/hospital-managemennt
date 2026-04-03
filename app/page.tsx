import Link from "next/link";
import Image from "next/image";

export default function LandingPage() {
  return (
    <>
      <header className="bg-white/70 backdrop-blur-xl docked full-width top-0 sticky z-50 shadow-[0_8px_40px_rgba(12,86,208,0.06)]">
        <div className="flex justify-between items-center w-full px-8 py-4 max-w-[1440px] mx-auto">
          <div className="flex items-center gap-8">
            <span className="text-xl font-extrabold tracking-tighter text-blue-800">
              Clinical Ethereal
            </span>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-blue-700 font-semibold border-b-2 border-blue-600 transition-colors py-1">
                Home
              </Link>
              <Link href="/doctors" className="text-slate-500 font-medium hover:bg-slate-100/50 transition-colors px-3 py-1 rounded-lg">
                Doctors
              </Link>
              <Link href="/services" className="text-slate-500 font-medium hover:bg-slate-100/50 transition-colors px-3 py-1 rounded-lg">
                Services
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="hidden md:block text-slate-500 font-medium hover:text-blue-600 transition-colors">
              Login
            </Link>
            <Link href="/register" className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-6 py-2.5 rounded-full font-semibold shadow-[0_8px_40px_rgba(12,86,208,0.06)] active:scale-95 duration-150 transition-all">
              Signup
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-16 pb-24 md:pt-32 md:pb-48">
          <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-6 space-y-8">
              <div className="inline-flex items-center gap-2 bg-primary-fixed px-4 py-1.5 rounded-full text-on-primary-fixed-variant text-sm font-semibold">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                  verified_user
                </span>
                Trusted by 10k+ Healthcare Professionals
              </div>
              <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tighter text-on-background leading-[1.1]">
                Healthcare <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container">Simplified</span>
              </h1>
              <p className="text-on-surface-variant text-xl md:text-2xl leading-relaxed max-w-xl">
                Professional care at your fingertips. Experience a seamless connection between patient needs and clinical excellence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/login" className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-10 py-5 rounded-xl font-bold text-lg shadow-[0_20px_50px_rgba(12,86,208,0.15)] hover:scale-[1.02] transition-transform active:scale-95 text-center">
                  Book Appointment
                </Link>
                <Link href="/doctors" className="bg-surface-container-high text-on-secondary-container px-10 py-5 rounded-xl font-bold text-lg hover:bg-surface-container-highest transition-colors active:scale-95 text-center">
                  View Doctors
                </Link>
              </div>
            </div>
            <div className="md:col-span-6 relative">
              <div className="absolute -top-12 -right-12 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-12 -left-12 w-96 h-96 bg-tertiary/5 rounded-full blur-3xl"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-[0_40px_80px_rgba(12,86,208,0.1)] border-8 border-white">
                {/* external image */}
                <img alt="Professional healthcare consultant" className="w-full h-auto aspect-[4/3] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3Ttqg0F-ZcryizkR1FvbTmnVvo3sMxXL1_FB9Tpcj05JGeWatQt4GRjfRsUE1_VwIIw_nPDZK4eOtclNQdujhKLYG4p1EWFi_QmQPV67i7R0bXhnuVTtBaRuy7aFgbQzcUAQIcp_GQyRjEmBF0_T_2wnT6a_JPPqpmF2lTwagRPglmGpDCSjByT5kwVIL932i9opytx-g2QwXnI-bVNj6FUo6U73XdBKZ19lOBi4dWOqSc6izq2b7NoiZDWPPkCZ-AMEold-vMZbl" />
                <div className="absolute bottom-6 left-6 right-6 bg-white/70 backdrop-blur-xl p-6 rounded-2xl flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-white">monitoring</span>
                  </div>
                  <div>
                    <p className="text-on-surface font-bold">Live Monitoring</p>
                    <p className="text-on-surface-variant text-sm">Real-time vitals tracking enabled</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Bento Grid */}
        <section className="py-24 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-16 space-y-4">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-background">Advanced Clinical Tools</h2>
              <p className="text-on-surface-variant max-w-2xl mx-auto text-lg">Harnessing the power of precision medicine and intuitive design to better serve your health journey.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="group bg-surface-container-lowest p-10 rounded-xl transition-all duration-300 hover:-translate-y-2">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-8 transition-colors group-hover:bg-primary group-hover:text-white text-primary">
                  <span className="material-symbols-outlined text-3xl">psychology</span>
                </div>
                <h3 className="font-headline text-xl font-bold mb-4">AI Diagnosis</h3>
                <p className="text-on-surface-variant leading-relaxed">
                  Smart diagnostics powered by advanced algorithms to assist in early detection and personalized health insights.
                </p>
              </div>
              <div className="group bg-surface-container-lowest p-10 rounded-xl transition-all duration-300 hover:-translate-y-2">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-8 transition-colors group-hover:bg-primary group-hover:text-white text-primary">
                  <span className="material-symbols-outlined text-3xl">calendar_month</span>
                </div>
                <h3 className="font-headline text-xl font-bold mb-4">Easy Booking</h3>
                <p className="text-on-surface-variant leading-relaxed">
                  Intuitive scheduling that respects your time. Book, reschedule, or cancel appointments with a single tap.
                </p>
              </div>
              <div className="group bg-surface-container-lowest p-10 rounded-xl transition-all duration-300 hover:-translate-y-2">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-8 transition-colors group-hover:bg-primary group-hover:text-white text-primary">
                  <span className="material-symbols-outlined text-3xl">shield_lock</span>
                </div>
                <h3 className="font-headline text-xl font-bold mb-4">Secure Records</h3>
                <p className="text-on-surface-variant leading-relaxed">
                  HIPAA-compliant data encryption ensures your medical history remains private and accessible only to you.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="space-y-4">
                <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-background">Patient Experiences</h2>
                <p className="text-on-surface-variant text-lg">Read how Clinical Ethereal is changing lives one consultation at a time.</p>
              </div>
              <div className="flex gap-2">
                <button className="p-3 rounded-full border border-outline-variant hover:bg-surface-container-high transition-colors">
                  <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <button className="p-3 rounded-full border border-outline-variant hover:bg-surface-container-high transition-colors">
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-surface-container-low p-10 rounded-xl border border-white/50">
                <div className="flex gap-1 mb-6 text-primary">
                  {Array(5).fill(null).map((_, i) => (
                    <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                </div>
                <p className="text-xl text-on-surface mb-8 italic">"The interface is so calming. Booking my cardiologist was faster than sending a text. Truly a digital sanctuary for healthcare."</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <img alt="Patient profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAMV05vHCWR3nkpyWCDsJRLGYdk0YSXzk9bs1hX4IcJLqtHYJdqPwuoW-tQC51Jjcb6xDXk7vwmXhmHaOHFgP1AbWY71Xg-lO6lVTjwRAAHMKS7RnHDrrnyS85f82C8SwYotF5TjB78KgrKTckxzSg5_rsYYqJuZn671Mk53-7747iXVsZXoBYqm-NciwST9xuLsV_c-931qMn1ymO68wjMO5G9QPgo8NguIkgV6ndZb6sTfgyvjHnz28Ul9FDTRCRWxp1q39R-xg1" />
                  </div>
                  <div>
                    <p className="font-bold text-on-surface">Sarah Jenkins</p>
                    <p className="text-sm text-on-surface-variant">Marketing Executive</p>
                  </div>
                </div>
              </div>
              <div className="bg-surface-container-low p-10 rounded-xl border border-white/50">
                <div className="flex gap-1 mb-6 text-primary">
                   {Array(5).fill(null).map((_, i) => (
                    <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                </div>
                <p className="text-xl text-on-surface mb-8 italic">"Finally, a system that understands both the doctor's need for precision and the patient's need for simple communication."</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <img alt="Patient profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEQhs_cQqV6QTPcV5wvyW-H-3P79nlEE6IGwHUAuNat2EFe1rGD5pTN1_FNWFoO3lOF3_WCNrtxzYH4f-TNtSp_u61SUd5vxkh305UdyD_HiGfl0kNWXQ-XVoGpZnDNcEwmsthCuYh7x3TVv9XLUkN8wybeQIo3FzDq5a-4zduZU4b3rSEupdVjplDa5jjfJ1bQwwRJmLF00yRE4qmU9z3FF-E9YonoP6Y6b_QFM8WJzX0eTgKArhedpwV-EWrLFR8H3cCAAeo7mnL" />
                  </div>
                  <div>
                    <p className="font-bold text-on-surface">David Chen</p>
                    <p className="text-sm text-on-surface-variant">Software Architect</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-8">
            <div className="bg-primary rounded-xl p-12 md:p-24 text-center text-on-primary relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-container opacity-50"></div>
              <div className="relative z-10 space-y-8">
                <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight">Ready to prioritize your health?</h2>
                <p className="text-primary-fixed max-w-xl mx-auto text-lg md:text-xl">Join thousands of patients who have already switched to a more intelligent way of managing their healthcare.</p>
                <Link href="/register" className="inline-block bg-white text-primary px-12 py-5 rounded-full font-bold text-lg shadow-xl hover:bg-primary-fixed transition-colors active:scale-95">
                  Get Started Now
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-50 w-full py-12 mt-auto border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-lg font-bold text-slate-900">Clinical Ethereal</span>
            <p className="font-inter text-xs tracking-wide text-slate-400">© 2024 Clinical Ethereal. Secure Healthcare Systems.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/" className="font-inter text-xs tracking-wide text-slate-400 hover:text-blue-500 transition-colors">Privacy Policy</Link>
            <Link href="/" className="font-inter text-xs tracking-wide text-slate-400 hover:text-blue-500 transition-colors">Terms of Service</Link>
            <Link href="/" className="font-inter text-xs tracking-wide text-slate-400 hover:text-blue-500 transition-colors">HIPAA Compliance</Link>
            <Link href="/" className="font-inter text-xs tracking-wide text-slate-400 hover:text-blue-500 transition-colors">Contact Support</Link>
          </div>
          <div className="flex gap-4">
            <a className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-slate-400 hover:text-primary transition-colors shadow-sm" href="#">
              <span className="material-symbols-outlined text-[20px]">public</span>
            </a>
            <a className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-slate-400 hover:text-primary transition-colors shadow-sm" href="#">
              <span className="material-symbols-outlined text-[20px]">mail</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
