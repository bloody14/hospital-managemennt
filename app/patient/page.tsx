
import Link from 'next/link';

export default function PatientPage() {
  return (
    <>
      
{/* NavigationDrawer (Sidebar) */}
<aside className="hidden md:flex flex-col h-screen w-72 fixed left-0 top-0 bg-slate-50 dark:bg-slate-950 p-6 space-y-2 z-40">
<div className="mb-10 px-2">
<span className="text-xl font-extrabold tracking-tighter text-blue-800 dark:text-blue-400">Clinical Ethereal</span>
</div>
<div className="flex items-center space-x-3 mb-8 p-3">
<img alt="Dr. Julian Vance" className="w-12 h-12 rounded-full border-2 border-white shadow-sm" data-alt="Close-up professional portrait of a medical doctor in a clean white coat with a stethoscope around their neck, soft studio lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8dXiaTp6NPxDLX_cXGY5uDIvOWA8D__5z4rAgo4lVff3oEJIV4sgcy9a3NIJMlx6vLJI9tnfGf1SScH6XSvCHwtjGBXL7SoR4bPT8inzAJ9WsAxalFZVWzPK8t7yNw8Zb5g578ffwM8hRywjIIQtdmXKc4tc0MAkBtt-mWyO1jNNb_ymWnGrYs48ZYzzBhctHpBasm_yi_BNJRnHbA3lsqMv0FxasCaVeH-A0ZxlS-EJ6nB35aTFI0AWt2BCr3OKueg3pjV04cZ-b"/>
<div className="overflow-hidden">
<p className="font-inter text-sm font-semibold text-on-surface truncate">Dr. Julian Vance</p>
<p className="text-xs text-slate-500">Chief of Surgery</p>
<div className="flex items-center mt-1">
<span className="w-2 h-2 bg-emerald-500 rounded-full mr-1.5"></span>
<span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">Online</span>
</div>
</div>
</div>
<nav className="space-y-1">
<a className="flex items-center space-x-3 px-4 py-3 bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-300 rounded-xl shadow-sm font-semibold transition-all duration-300 ease-out" href="#">
<span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
<span className="font-inter text-sm font-medium">Overview</span>
</a>
<a className="flex items-center space-x-3 px-4 py-3 text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 rounded-xl transition-all duration-300 ease-out" href="#">
<span className="material-symbols-outlined" data-icon="calendar_today">calendar_today</span>
<span className="font-inter text-sm font-medium">Schedule</span>
</a>
<a className="flex items-center space-x-3 px-4 py-3 text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 rounded-xl transition-all duration-300 ease-out" href="#">
<span className="material-symbols-outlined" data-icon="group">group</span>
<span className="font-inter text-sm font-medium">Patients</span>
</a>
<a className="flex items-center space-x-3 px-4 py-3 text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 rounded-xl transition-all duration-300 ease-out" href="#">
<span className="material-symbols-outlined" data-icon="medication">medication</span>
<span className="font-inter text-sm font-medium">Prescriptions</span>
</a>
<a className="flex items-center space-x-3 px-4 py-3 text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 rounded-xl transition-all duration-300 ease-out" href="#">
<span className="material-symbols-outlined" data-icon="forum">forum</span>
<span className="font-inter text-sm font-medium">Consultations</span>
</a>
<a className="flex items-center space-x-3 px-4 py-3 text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 rounded-xl transition-all duration-300 ease-out" href="#">
<span className="material-symbols-outlined" data-icon="analytics">analytics</span>
<span className="font-inter text-sm font-medium">Analytics</span>
</a>
</nav>
</aside>
{/* Main Content Canvas */}
<main className="flex-1 md:ml-72 min-h-screen flex flex-col">
{/* TopAppBar */}
<header className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl docked full-width top-0 sticky z-50 shadow-[0_8px_40px_rgba(12,86,208,0.06)]">
<div className="flex justify-between items-center w-full px-8 py-4 max-w-[1440px] mx-auto">
<div className="flex items-center space-x-6 flex-1">
<button className="md:hidden text-slate-900">
<span className="material-symbols-outlined">menu</span>
</button>
{/* Search Bar */}
<div className="relative w-full max-w-md hidden sm:block">
<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl">search</span>
<input className="w-full bg-surface-container-low border-none rounded-full py-2.5 pl-12 pr-4 focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium text-on-surface" placeholder="Search for doctors, specialists, or labs..." type="text"/>
</div>
</div>
<div className="flex items-center space-x-4">
<button className="p-2 rounded-full hover:bg-slate-100/50 transition-colors text-slate-500 relative">
<span className="material-symbols-outlined">notifications</span>
<span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
</button>
<div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
<img alt="User profile" className="w-10 h-10 rounded-full object-cover border-2 border-blue-50 shadow-sm" data-alt="Close up portrait of a young male patient with a friendly smile in a casual setting, natural sunlight" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTAPaqBrvW8PxVPf5ndaZ-RR-4ptZ2YCz6S6GQHOcXawYzSx6awynCgkhAJf_8DrNs4ZzYkvjN5hBU7Z5vCjRjHWv9tHeM2a4ShnM1alZBlpLSbDdL2Dymv3zWGxckwlWox7cDtbuoWEZL_1FPGaTVqkJR0me64yXKu--82mLjTD2478ZAaqvhMQVOMtjlUMdUT78nPuL2hCD_5FpG07oqIFXZWDEtCMHqZH6uOsR9CzYV2XEwJIZsaWKcT8lDds2hDA_RbEeLHY5G"/>
</div>
</div>
</header>
{/* Dashboard Content */}
<div className="p-8 max-w-[1440px] mx-auto w-full space-y-10">
{/* Hero Greeting & Action */}
<section className="flex flex-col lg:flex-row justify-between items-end lg:items-center gap-6">
<div>
<h1 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2 font-headline">Welcome back, Julian.</h1>
<p className="text-on-surface-variant font-medium">Your health journey is looking stable. You have 1 alert to review.</p>
</div>
<button className="bg-gradient-to-br from-primary to-primary-container text-white px-8 py-4 rounded-3xl font-bold flex items-center gap-3 shadow-[0_8px_40px_rgba(12,86,208,0.2)] hover:scale-105 transition-transform duration-150 active:scale-95">
<span className="material-symbols-outlined" style={{'fontVariationSettings':'\'FILL\' 1'}}>add_circle</span>
                    Book New Appointment
                </button>
</section>
{/* Bento Grid Overview */}
<div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
{/* Next Appointment Card */}
<div className="md:col-span-2 lg:col-span-2 bg-surface-container-lowest p-8 rounded-3xl shadow-[0_8px_40px_rgba(12,86,208,0.06)] border border-blue-50 relative overflow-hidden group">
<div className="absolute top-0 right-0 p-8 opacity-10 scale-150 group-hover:scale-110 transition-transform duration-700">
<span className="material-symbols-outlined text-8xl text-primary">event_upcoming</span>
</div>
<div className="relative z-10 flex flex-col h-full">
<span className="text-xs font-bold uppercase tracking-widest text-primary mb-6 flex items-center">
<span className="w-2 h-2 bg-primary rounded-full mr-2"></span> Next Appointment
                        </span>
<div className="flex items-center gap-6 mb-8">
<img alt="Dr. Smith" className="w-16 h-16 rounded-2xl object-cover shadow-md" data-alt="Professional portrait of a middle-aged female doctor, wearing a white coat, friendly expression, clean clinical background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFonvEVKNmZSA_wmKQoeGsXU8kIfVJYmv2dfxcGANb2iF041ztoEwpEXiyoA-y-HJ5JwrH0ZO6NxN6-cwV54LH-c8qTHPGnItUgFKMXfHO_QCDCOJPfBDGHbmwyUawLtyC6ND168ILSX87fNQLet_-H9YOO54aOo_SHZlp6sbzILl3Fk_96S8fYkLRsv1yik_uJ1S-0Hhb-gxHsw3a3y0vD44eKjL-WMqeIfd8DE3Geo9zgt1i7ZnQrWXjOXzhSnnxXiQH0ghlJYgz"/>
<div>
<h3 className="text-2xl font-bold text-on-surface">Dr. Sarah Smith</h3>
<p className="text-on-surface-variant font-medium">Cardiology Specialist</p>
</div>
</div>
<div className="mt-auto flex items-center gap-8">
<div className="flex items-center gap-3">
<div className="bg-primary-fixed p-2 rounded-xl">
<span className="material-symbols-outlined text-primary">calendar_month</span>
</div>
<span className="font-bold text-on-surface">Oct 24, 2024</span>
</div>
<div className="flex items-center gap-3">
<div className="bg-primary-fixed p-2 rounded-xl">
<span className="material-symbols-outlined text-primary">schedule</span>
</div>
<span className="font-bold text-on-surface">2:00 PM</span>
</div>
</div>
</div>
</div>
{/* Alert Card */}
<div className="bg-tertiary text-white p-8 rounded-3xl shadow-xl flex flex-col justify-between group relative overflow-hidden">
<div className="absolute -bottom-4 -right-4 opacity-20 group-hover:scale-125 transition-transform">
<span className="material-symbols-outlined text-9xl">lab_profile</span>
</div>
<div>
<span className="material-symbols-outlined text-3xl mb-4" style={{'fontVariationSettings':'\'FILL\' 1'}}>error</span>
<h3 className="text-xl font-bold mb-2 font-headline">Action Required</h3>
<p className="text-white/80 text-sm leading-relaxed">Your Lab Report for Blood Analysis is now ready for review.</p>
</div>
<a className="mt-6 flex items-center gap-2 font-bold text-sm underline-offset-4 hover:underline" href="#">
                        View Report <span className="material-symbols-outlined text-sm">arrow_forward</span>
</a>
</div>
{/* Past Visits Summary */}
<div className="bg-surface-container-low p-8 rounded-3xl flex flex-col justify-center items-center text-center">
<div className="text-5xl font-black text-primary mb-2 font-headline tracking-tighter">03</div>
<p className="text-on-surface-variant font-bold uppercase text-[10px] tracking-[0.2em] mb-4">Past Visits (2024)</p>
<div className="w-16 h-1 bg-primary/10 rounded-full mb-6"></div>
<button className="text-primary font-bold text-sm hover:opacity-70 transition-opacity">Full History</button>
</div>
</div>
{/* Medical History Timeline Section */}
<section className="space-y-6">
<div className="flex justify-between items-end px-2">
<h2 className="text-2xl font-bold tracking-tight text-on-surface">Medical History Timeline</h2>
<button className="text-sm font-semibold text-primary flex items-center gap-1">
                        Filter by Date <span className="material-symbols-outlined text-sm">filter_list</span>
</button>
</div>
<div className="bg-surface-container-lowest rounded-[2rem] p-4 shadow-[0_8px_40px_rgba(12,86,208,0.04)] border border-slate-100">
{/* Timeline Item 1 */}
<div className="group flex flex-col md:flex-row items-start md:items-center gap-6 p-6 hover:bg-slate-50/80 transition-colors rounded-2xl relative">
<div className="flex flex-col items-center">
<div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center">
<span className="text-xs font-bold text-slate-400">SEPT</span>
<span className="text-lg font-black text-on-surface leading-none">12</span>
</div>
<div className="hidden md:block w-px h-12 bg-slate-200 mt-2"></div>
</div>
<div className="flex-1">
<div className="flex flex-wrap items-center gap-3 mb-1">
<h4 className="text-lg font-bold text-on-surface">General Health Checkup</h4>
<span className="bg-secondary-container text-on-secondary-container text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Completed</span>
</div>
<p className="text-on-surface-variant text-sm font-medium">Dr. Alan Marcus • Internal Medicine</p>
</div>
<div className="flex gap-2">
<button className="p-3 text-slate-400 hover:text-primary hover:bg-white rounded-xl transition-all">
<span className="material-symbols-outlined">description</span>
</button>
<button className="p-3 text-slate-400 hover:text-primary hover:bg-white rounded-xl transition-all">
<span className="material-symbols-outlined">share</span>
</button>
</div>
</div>
{/* Timeline Item 2 */}
<div className="group flex flex-col md:flex-row items-start md:items-center gap-6 p-6 hover:bg-slate-50/80 transition-colors rounded-2xl relative">
<div className="flex flex-col items-center">
<div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center">
<span className="text-xs font-bold text-slate-400">AUG</span>
<span className="text-lg font-black text-on-surface leading-none">28</span>
</div>
<div className="hidden md:block w-px h-12 bg-slate-200 mt-2"></div>
</div>
<div className="flex-1">
<div className="flex flex-wrap items-center gap-3 mb-1">
<h4 className="text-lg font-bold text-on-surface">Dermatology Consultation</h4>
<span className="bg-secondary-container text-on-secondary-container text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Completed</span>
</div>
<p className="text-on-surface-variant text-sm font-medium">Dr. Lisa Ray • Skin Specialist</p>
</div>
<div className="flex gap-2">
<button className="p-3 text-slate-400 hover:text-primary hover:bg-white rounded-xl transition-all">
<span className="material-symbols-outlined">description</span>
</button>
<button className="p-3 text-slate-400 hover:text-primary hover:bg-white rounded-xl transition-all">
<span className="material-symbols-outlined">share</span>
</button>
</div>
</div>
{/* Timeline Item 3 */}
<div className="group flex flex-col md:flex-row items-start md:items-center gap-6 p-6 hover:bg-slate-50/80 transition-colors rounded-2xl">
<div className="flex flex-col items-center">
<div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center">
<span className="text-xs font-bold text-slate-400">MAY</span>
<span className="text-lg font-black text-on-surface leading-none">05</span>
</div>
</div>
<div className="flex-1">
<div className="flex flex-wrap items-center gap-3 mb-1">
<h4 className="text-lg font-bold text-on-surface">Emergency Care (Flu Symptoms)</h4>
<span className="bg-error-container text-on-error-container text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Follow-up Recommended</span>
</div>
<p className="text-on-surface-variant text-sm font-medium">St. Mary’s Emergency Unit</p>
</div>
<div className="flex gap-2">
<button className="p-3 text-slate-400 hover:text-primary hover:bg-white rounded-xl transition-all">
<span className="material-symbols-outlined">description</span>
</button>
<button className="p-3 text-slate-400 hover:text-primary hover:bg-white rounded-xl transition-all">
<span className="material-symbols-outlined">share</span>
</button>
</div>
</div>
</div>
</section>
</div>
{/* Footer */}
<footer className="w-full py-12 mt-auto bg-slate-50 dark:bg-slate-950 border-t border-slate-200/50 dark:border-slate-800/50">
<div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4">
<div className="text-lg font-bold text-slate-900 dark:text-white">Clinical Ethereal</div>
<p className="font-inter text-xs tracking-wide text-blue-800 dark:text-blue-400">© 2024 Clinical Ethereal. Secure Healthcare Systems.</p>
<div className="flex gap-6">
<a className="text-slate-400 hover:text-slate-600 font-inter text-xs tracking-wide transition-colors" href="#">Privacy Policy</a>
<a className="text-slate-400 hover:text-slate-600 font-inter text-xs tracking-wide transition-colors" href="#">Terms of Service</a>
<a className="text-slate-400 hover:text-slate-600 font-inter text-xs tracking-wide transition-colors" href="#">HIPAA Compliance</a>
</div>
</div>
</footer>
</main>
{/* Mobile Navigation Bar */}
<nav className="md:hidden fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-lg border-t border-slate-100 flex justify-around items-center py-4 px-2 z-50">
<a className="flex flex-col items-center text-primary" href="#">
<span className="material-symbols-outlined" style={{'fontVariationSettings':'\'FILL\' 1'}}>dashboard</span>
<span className="text-[10px] font-bold mt-1 uppercase tracking-tighter">Dashboard</span>
</a>
<a className="flex flex-col items-center text-slate-400" href="#">
<span className="material-symbols-outlined">calendar_today</span>
<span className="text-[10px] font-bold mt-1 uppercase tracking-tighter">Schedule</span>
</a>
<a className="flex flex-col items-center text-slate-400" href="#">
<span className="material-symbols-outlined">description</span>
<span className="text-[10px] font-bold mt-1 uppercase tracking-tighter">Reports</span>
</a>
<a className="flex flex-col items-center text-slate-400" href="#">
<span className="material-symbols-outlined">person</span>
<span className="text-[10px] font-bold mt-1 uppercase tracking-tighter">Profile</span>
</a>
</nav>
{/* Contextual FAB (Hidden on Mobile Nav as per logic, or used specifically for Task screens) */}
{/* Positioned for desktop as a floating helper if needed, but primary book button is in hero */}

    </>
  );
}
