
import Link from 'next/link';

export default function AppointmentPage() {
  return (
    <>
      
{/* Navigation Shell */}
<aside className="hidden md:flex flex-col h-screen w-72 fixed left-0 top-0 bg-slate-50 dark:bg-slate-950 p-6 space-y-2 z-40 transition-all duration-300 ease-out">
<div className="mb-10 flex items-center gap-4 px-2">
<div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white">
<span className="material-symbols-outlined">clinical_notes</span>
</div>
<div>
<h2 className="text-on-surface font-headline font-bold leading-tight">Dr. Julian Vance</h2>
<p className="text-on-surface-variant text-xs">Chief of Surgery</p>
</div>
</div>
<nav className="flex-1 space-y-2">
<a className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 font-inter text-sm font-medium transition-colors" href="#">
<span className="material-symbols-outlined">dashboard</span>
<span>Overview</span>
</a>
<a className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-300 rounded-xl shadow-sm font-semibold font-inter text-sm transition-all" href="#">
<span className="material-symbols-outlined">calendar_today</span>
<span>Schedule</span>
</a>
<a className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 font-inter text-sm font-medium transition-colors" href="#">
<span className="material-symbols-outlined">group</span>
<span>Patients</span>
</a>
<a className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 font-inter text-sm font-medium transition-colors" href="#">
<span className="material-symbols-outlined">medication</span>
<span>Prescriptions</span>
</a>
<a className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 font-inter text-sm font-medium transition-colors" href="#">
<span className="material-symbols-outlined">forum</span>
<span>Consultations</span>
</a>
<a className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 font-inter text-sm font-medium transition-colors" href="#">
<span className="material-symbols-outlined">analytics</span>
<span>Analytics</span>
</a>
</nav>
<div className="pt-6 border-t border-slate-200/50">
<div className="flex items-center gap-2 text-xs text-on-surface-variant font-medium uppercase tracking-wider px-4 mb-4">
<span className="w-2 h-2 rounded-full bg-emerald-500"></span>
<span>System Secure</span>
</div>
</div>
</aside>
{/* Main Content Canvas */}
<main className="md:ml-72 min-h-screen flex flex-col relative">
{/* Top App Bar */}
<header className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl sticky top-0 z-50 shadow-[0_8px_40px_rgba(12,86,208,0.06)]">
<div className="flex justify-between items-center w-full px-8 py-4 max-w-[1440px] mx-auto">
<h1 className="text-xl font-extrabold tracking-tighter text-blue-800 dark:text-blue-400 font-headline">Clinical Ethereal</h1>
<div className="flex items-center gap-4">
<button className="p-2 rounded-full hover:bg-slate-100/50 transition-colors text-on-surface-variant">
<span className="material-symbols-outlined">search</span>
</button>
<button className="p-2 rounded-full hover:bg-slate-100/50 transition-colors text-on-surface-variant">
<span className="material-symbols-outlined">notifications</span>
</button>
<div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden border-2 border-white shadow-sm">
<img alt="Doctor profile" data-alt="professional headshot of a mature male doctor with kind eyes and short grey hair in a clinical setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-gPdmvJpPcY3OVgJNjPQTfvhODpqCdattEZ_rd47JJv36z55iFUJDzNzed1xNKF9xVnSQ5CT5aHY_vr9VEl-NATmJXojUIaG0N8paCfDd-bq4U4dpBavjcMxzDJr0yA5B9X-4URwbIl9J2vWvmC9BJM1Jf_309pcyuEvBpQvVX8TDK6jvIKC52XpfjUsbzBxZX4QQNpp6csn5yqDT8pOEwfYIMzH12U8WMyR0tgbRjIWeZ-SzR3SACBw1Cu8NzA_yelcSKWKwi908"/>
</div>
</div>
</div>
</header>
<section className="p-8 max-w-7xl w-full mx-auto space-y-8 flex-1">
{/* Hero Header */}
<div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
<div className="space-y-2">
<span className="text-primary font-semibold tracking-wider text-xs uppercase">Appointment Center</span>
<h2 className="text-4xl font-headline font-extrabold text-on-surface tracking-tight">Book a Consultation</h2>
<p className="text-on-surface-variant max-w-md">Find and schedule with our top-rated specialists within seconds.</p>
</div>
{/* Search & Filters */}
<div className="flex flex-wrap items-center gap-3">
<div className="relative min-w-[240px]">
<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">location_on</span>
<select className="w-full pl-10 pr-4 py-3 bg-surface-container-low border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20 transition-all appearance-none">
<option>Main Medical Center, NY</option>
<option>West Wing Clinic</option>
<option>Virtual Consultation</option>
</select>
</div>
<button className="flex items-center gap-2 px-6 py-3 bg-surface-container-high rounded-xl text-sm font-semibold text-on-surface hover:bg-surface-container-highest transition-colors">
<span className="material-symbols-outlined text-sm">tune</span>
<span>Filters</span>
</button>
</div>
</div>
{/* Main Booking Grid */}
<div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">
{/* Doctor Selection (Left/Center) */}
<div className="xl:col-span-2 space-y-6">
<div className="flex items-center justify-between mb-2">
<h3 className="font-headline font-bold text-xl">Available Specialists</h3>
<span className="text-on-surface-variant text-sm font-medium">12 Results found</span>
</div>
{/* Bento-style Doctor Cards */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
{/* Active Card */}
<div className="bg-surface-container-lowest p-6 rounded-2xl shadow-[0_8px_40px_rgba(12,86,208,0.06)] border-2 border-primary/10 relative overflow-hidden group">
<div className="absolute top-0 right-0 p-4">
<div className="bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Selected</div>
</div>
<div className="flex items-start gap-4 mb-6">
<div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0">
<img className="w-full h-full object-cover" data-alt="professional female doctor in a white coat smiling confidently with clinical hallway in the background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCW9ak6kLHr8fnkU-q4-w1VLTSB0qKJ0tr7T14kDNIupnIr05l1fGAR696EG0MhDaq7oF7Zo8s68akCZ_gePlFHMaHTh0GHPMvO4yBaONgS8VBN-QDQpM00GIwhpjtK2B0PoZXPwYRuaWXfit2XBRKpcYcyqJ0ZyWnsFF6ajueh9z_dhF4_nWgJ0g81D9N6isz7s8NHDrh_G0VNZgWK1Do99VPjg4KcfOaK6tT1s-fyenfnVE5d9NId1LMXm3yGw892F-NhNkKdN599"/>
</div>
<div className="space-y-1">
<h4 className="font-headline font-bold text-lg">Dr. Sarah Johnson</h4>
<p className="text-on-surface-variant text-sm font-medium">Senior Cardiologist</p>
<div className="flex items-center gap-1 text-amber-500">
<span className="material-symbols-outlined text-sm" style={{'fontVariationSettings':'\'FILL\' 1'}}>star</span>
<span className="text-xs font-bold text-on-surface">4.8</span>
<span className="text-[10px] text-on-surface-variant">(120 reviews)</span>
</div>
</div>
</div>
<div className="flex items-center justify-between pt-4 border-t border-surface-container-high">
<div className="text-xs text-on-surface-variant">Next available: <span className="text-on-surface font-semibold">Today</span></div>
<div className="text-primary font-bold text-lg">$120<span className="text-xs font-normal text-on-surface-variant">/visit</span></div>
</div>
</div>
{/* Secondary Card */}
<div className="bg-surface-container-lowest p-6 rounded-2xl hover:shadow-lg transition-all border border-transparent hover:border-outline-variant group cursor-pointer">
<div className="flex items-start gap-4 mb-6">
<div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0">
<img className="w-full h-full object-cover" data-alt="young male doctor with stethoscope smiling in a bright modern clinic office" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCc72fLDki_-LhsGiZTwmIoZwmMo1KVFmC9AyJRDonhnYYM96Wu5HRIt8Hz0Ui6eezFRMyRLNx02-Ygu1WMzL1l8pZsPUy0TDFimHD-BjsF-0UOHRDiwLQ-p3J9SDGkvWO4MkjsjTD6ouVQfX-I0m0NLM6488FO2hjYUHnZdvnFgCSIynnDn_e1vJoyCVlyN3f9qjoshdQeJUAq1yfeSWxSHfdftd4oYIc4sUkx5lNGjEXIO3Csmj80_gc7Smdzl37Z7a2BC5c8zRVU"/>
</div>
<div className="space-y-1">
<h4 className="font-headline font-bold text-lg">Dr. Michael Chen</h4>
<p className="text-on-surface-variant text-sm font-medium">Neurologist</p>
<div className="flex items-center gap-1 text-amber-500">
<span className="material-symbols-outlined text-sm" style={{'fontVariationSettings':'\'FILL\' 1'}}>star</span>
<span className="text-xs font-bold text-on-surface">4.9</span>
<span className="text-[10px] text-on-surface-variant">(85 reviews)</span>
</div>
</div>
</div>
<div className="flex items-center justify-between pt-4 border-t border-surface-container-high">
<div className="text-xs text-on-surface-variant">Next available: <span className="text-on-surface font-semibold">Tomorrow</span></div>
<div className="text-primary font-bold text-lg">$145<span className="text-xs font-normal text-on-surface-variant">/visit</span></div>
</div>
</div>
{/* Card 3 */}
<div className="bg-surface-container-lowest p-6 rounded-2xl hover:shadow-lg transition-all border border-transparent hover:border-outline-variant group cursor-pointer">
<div className="flex items-start gap-4 mb-6">
<div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0">
<img className="w-full h-full object-cover" data-alt="female specialist doctor in modern glasses looking at camera with friendly expression" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWplgKVx9dki6-nULPl7jxoJvto3z8-0FcU0KpmjkWZX6OTe9qQrDpZ3jcyq9vOkX5XiWfpg3Xnuf3Hmv_Ujaw4TYJ6p9GovKUywcz2HV0flcUJGbT_IMc4lOqWUczlbY2c7nD-k3v3Qkd--2ulD1pBgeNHlzIgwoYpcACEmqINF-gTi0fSOtP7Y48O-HFsEtyDgqEOtV3MxBaj_8u50NDBB7y3m4ic8LzawTc7hafAp5x4gu89TvHjA4luDDUzLHkYiCJhzA_14e4"/>
</div>
<div className="space-y-1">
<h4 className="font-headline font-bold text-lg">Dr. Elena Rodriguez</h4>
<p className="text-on-surface-variant text-sm font-medium">General Practitioner</p>
<div className="flex items-center gap-1 text-amber-500">
<span className="material-symbols-outlined text-sm" style={{'fontVariationSettings':'\'FILL\' 1'}}>star</span>
<span className="text-xs font-bold text-on-surface">4.7</span>
<span className="text-[10px] text-on-surface-variant">(210 reviews)</span>
</div>
</div>
</div>
<div className="flex items-center justify-between pt-4 border-t border-surface-container-high">
<div className="text-xs text-on-surface-variant">Next available: <span className="text-on-surface font-semibold">In 2 days</span></div>
<div className="text-primary font-bold text-lg">$90<span className="text-xs font-normal text-on-surface-variant">/visit</span></div>
</div>
</div>
{/* Trust Indicator / Placeholder */}
<div className="bg-primary/5 p-6 rounded-2xl border border-dashed border-primary/20 flex flex-col items-center justify-center text-center space-y-4">
<div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary shadow-sm">
<span className="material-symbols-outlined">verified</span>
</div>
<div className="space-y-1 px-4">
<p className="text-sm font-bold">100% Verified Professionals</p>
<p className="text-[11px] text-on-surface-variant">All Clinical Ethereal partners undergo rigorous background and license checks.</p>
</div>
</div>
</div>
</div>
{/* Scheduling Panel (Right) */}
<div className="bg-surface-container-lowest rounded-3xl p-8 shadow-[0_8px_40px_rgba(12,86,208,0.06)] space-y-8 sticky top-24">
<div className="space-y-4">
<div className="flex items-center justify-between">
<h3 className="font-headline font-bold text-lg">Select Schedule</h3>
<button className="text-primary text-xs font-bold hover:underline">View Calendar</button>
</div>
{/* Date Scroller */}
<div className="flex gap-3 overflow-x-auto hide-scrollbar py-2 -mx-2 px-2">
<div className="flex flex-col items-center justify-center min-w-[64px] h-20 bg-primary rounded-2xl text-white shadow-lg shadow-primary/20">
<span className="text-[10px] font-bold uppercase opacity-80">Mon</span>
<span className="text-lg font-bold">22</span>
</div>
<div className="flex flex-col items-center justify-center min-w-[64px] h-20 bg-surface-container-low rounded-2xl text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer">
<span className="text-[10px] font-bold uppercase">Tue</span>
<span className="text-lg font-bold">23</span>
</div>
<div className="flex flex-col items-center justify-center min-w-[64px] h-20 bg-surface-container-low rounded-2xl text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer">
<span className="text-[10px] font-bold uppercase">Wed</span>
<span className="text-lg font-bold">24</span>
</div>
<div className="flex flex-col items-center justify-center min-w-[64px] h-20 bg-surface-container-low rounded-2xl text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer">
<span className="text-[10px] font-bold uppercase">Thu</span>
<span className="text-lg font-bold">25</span>
</div>
<div className="flex flex-col items-center justify-center min-w-[64px] h-20 bg-surface-container-low rounded-2xl text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer">
<span className="text-[10px] font-bold uppercase">Fri</span>
<span className="text-lg font-bold">26</span>
</div>
</div>
{/* Time Slots */}
<div className="space-y-4">
<p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Available Times</p>
<div className="grid grid-cols-3 gap-2">
<button className="py-3 px-2 rounded-xl bg-surface-container-low text-xs font-bold hover:bg-primary-fixed hover:text-on-primary-fixed transition-all">09:00 AM</button>
<button className="py-3 px-2 rounded-xl bg-primary text-white text-xs font-bold shadow-md shadow-primary/20 ring-2 ring-primary/20 ring-offset-2">10:30 AM</button>
<button className="py-3 px-2 rounded-xl bg-surface-container-low text-xs font-bold hover:bg-primary-fixed hover:text-on-primary-fixed transition-all">11:15 AM</button>
<button className="py-3 px-2 rounded-xl bg-surface-container-low text-xs font-bold opacity-50 cursor-not-allowed">01:00 PM</button>
<button className="py-3 px-2 rounded-xl bg-surface-container-low text-xs font-bold hover:bg-primary-fixed hover:text-on-primary-fixed transition-all">02:30 PM</button>
<button className="py-3 px-2 rounded-xl bg-surface-container-low text-xs font-bold hover:bg-primary-fixed hover:text-on-primary-fixed transition-all">04:45 PM</button>
</div>
</div>
</div>
{/* Booking Summary */}
<div className="p-6 bg-surface-container-low rounded-2xl space-y-3">
<div className="flex justify-between text-sm">
<span className="text-on-surface-variant">Consultation Fee</span>
<span className="font-bold">$120.00</span>
</div>
<div className="flex justify-between text-sm">
<span className="text-on-surface-variant">Service Charge</span>
<span className="font-bold">$5.00</span>
</div>
<div className="pt-3 border-t border-outline-variant flex justify-between">
<span className="font-bold text-on-surface">Total Amount</span>
<span className="font-extrabold text-primary text-xl">$125.00</span>
</div>
</div>
{/* Final CTA */}
<button className="w-full py-4 bg-gradient-to-br from-primary to-primary-container text-on-primary font-headline font-bold rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2">
<span>Confirm Booking</span>
<span className="material-symbols-outlined text-sm">arrow_forward</span>
</button>
<p className="text-[10px] text-center text-on-surface-variant font-medium px-4">By clicking Confirm, you agree to our 24-hour cancellation policy.</p>
</div>
</div>
</section>
{/* Footer */}
<footer className="w-full py-12 mt-auto bg-slate-50 dark:bg-slate-950 border-t border-slate-200/50 dark:border-slate-800/50">
<div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
<div className="space-y-2 text-center md:text-left">
<div className="text-lg font-bold text-slate-900 dark:text-white">Clinical Ethereal</div>
<p className="text-slate-400 font-inter text-xs tracking-wide">© 2024 Clinical Ethereal. Secure Healthcare Systems.</p>
</div>
<div className="flex flex-wrap justify-center gap-6">
<a className="text-slate-400 hover:text-blue-500 font-inter text-xs tracking-wide transition-colors" href="#">Privacy Policy</a>
<a className="text-slate-400 hover:text-blue-500 font-inter text-xs tracking-wide transition-colors" href="#">Terms of Service</a>
<a className="text-slate-400 hover:text-blue-500 font-inter text-xs tracking-wide transition-colors" href="#">HIPAA Compliance</a>
<a className="text-slate-400 hover:text-blue-500 font-inter text-xs tracking-wide transition-colors" href="#">Contact Support</a>
</div>
</div>
</footer>
</main>
{/* Mobile Bottom Navigation */}
<nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-surface-container-high flex justify-around items-center py-3 px-4 z-50">
<button className="flex flex-col items-center gap-1 text-slate-400">
<span className="material-symbols-outlined">dashboard</span>
<span className="text-[10px] font-bold">Home</span>
</button>
<button className="flex flex-col items-center gap-1 text-primary">
<span className="material-symbols-outlined" style={{'fontVariationSettings':'\'FILL\' 1'}}>calendar_today</span>
<span className="text-[10px] font-bold">Schedule</span>
</button>
<button className="flex flex-col items-center gap-1 text-slate-400">
<span className="material-symbols-outlined">forum</span>
<span className="text-[10px] font-bold">Inbox</span>
</button>
<button className="flex flex-col items-center gap-1 text-slate-400">
<span className="material-symbols-outlined">person</span>
<span className="text-[10px] font-bold">Profile</span>
</button>
</nav>

    </>
  );
}
