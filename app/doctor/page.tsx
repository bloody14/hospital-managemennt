
import Link from 'next/link';

export default function DoctorPage() {
  return (
    <>
      
{/* Navigation Drawer (SideNav) */}
<aside className="hidden md:flex flex-col h-screen w-72 fixed left-0 top-0 bg-slate-50 dark:bg-slate-950 p-6 space-y-2 z-40">
<div className="flex items-center gap-4 mb-10 px-2">
<div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary-fixed-dim shadow-sm">
<img alt="Dr. Julian Vance" className="w-full h-full object-cover" data-alt="Close-up portrait of a professional male doctor in a white lab coat with a warm, confident expression in a bright clinical setting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVQ06YL3shw4sKY9SPy5HoDDYIRqMcqEqeZ47T_MGh2MU25s0KHsEVwRvh2EWs5JAfvRrXTKDdiBvly0ZvoeQ0ohQmx9FtHWQ0lyAeudAWGajiO_VwM9OUpB7Pytg4PiDaxl-UCLUKUcYYHw4JmsJjIaBJmVz7r7MuqTDDVbM7cSjb0IpIWlQF5jtvpBUx5bF3mHrHBQO3G3ts-137MEijVTt8Ag9qP5GuwPgdfcSOQer7XQ5y50jDTAo6UBH3qntrauf4jTpMzQcS"/>
</div>
<div>
<h3 className="font-headline font-bold text-on-surface leading-tight">Dr. Julian Vance</h3>
<p className="text-xs text-on-surface-variant">Chief of Surgery</p>
<div className="flex items-center gap-1.5 mt-1">
<span className="w-2 h-2 rounded-full bg-emerald-500"></span>
<span className="text-[10px] uppercase tracking-wider font-bold text-emerald-600">Online</span>
</div>
</div>
</div>
<nav className="flex-1 space-y-1">
{/* Overview - ACTIVE */}
<a className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-300 rounded-xl shadow-sm font-semibold transition-all duration-300 ease-out" href="#">
<span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
<span>Overview</span>
</a>
<a className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-300 ease-out" href="#">
<span className="material-symbols-outlined" data-icon="calendar_today">calendar_today</span>
<span>Schedule</span>
</a>
<a className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-300 ease-out" href="#">
<span className="material-symbols-outlined" data-icon="group">group</span>
<span>Patients</span>
</a>
<a className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-300 ease-out" href="#">
<span className="material-symbols-outlined" data-icon="medication">medication</span>
<span>Prescriptions</span>
</a>
<a className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-300 ease-out" href="#">
<span className="material-symbols-outlined" data-icon="forum">forum</span>
<span>Consultations</span>
</a>
<a className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-300 ease-out" href="#">
<span className="material-symbols-outlined" data-icon="analytics">analytics</span>
<span>Analytics</span>
</a>
</nav>
<div className="pt-6 border-t border-slate-200/50">
<button className="w-full flex items-center justify-center gap-2 bg-gradient-to-br from-primary to-primary-container text-white py-3.5 rounded-xl font-bold shadow-lg shadow-blue-900/10 hover:opacity-90 transition-opacity">
<span className="material-symbols-outlined" data-icon="add">add</span>
<span>Add Prescription</span>
</button>
</div>
</aside>
{/* Main Content Canvas */}
<main className="flex-1 md:ml-72 flex flex-col min-h-screen">
{/* TopAppBar */}
<header className="bg-white/70 backdrop-blur-xl sticky top-0 z-50 shadow-[0_8px_40px_rgba(12,86,208,0.06)]">
<div className="flex justify-between items-center w-full px-8 py-4 max-w-[1440px] mx-auto">
<div className="flex items-center gap-4">
<span className="text-xl font-extrabold tracking-tighter text-blue-800 font-headline">Clinical Ethereal</span>
</div>
<div className="flex items-center gap-6">
{/* Availability Toggle */}
<div className="hidden sm:flex items-center bg-surface-container-low px-4 py-2 rounded-full gap-3 border border-outline-variant/10">
<span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Available</span>
<button className="w-10 h-5 bg-primary-container rounded-full relative flex items-center transition-all">
<span className="absolute right-1 w-3 h-3 bg-white rounded-full"></span>
</button>
</div>
<div className="flex items-center gap-2">
<button className="p-2.5 rounded-full text-blue-700 hover:bg-slate-100/50 transition-colors relative">
<span className="material-symbols-outlined" data-icon="notifications">notifications</span>
<span className="absolute top-2.5 right-2.5 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
</button>
<button className="md:hidden p-2.5 rounded-full text-blue-700 hover:bg-slate-100/50 transition-colors">
<span className="material-symbols-outlined" data-icon="menu">menu</span>
</button>
</div>
</div>
</div>
</header>
<div className="p-8 max-w-[1440px] mx-auto w-full space-y-8">
{/* Dashboard Bento Grid */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
{/* Today's Stats (Wide) */}
<section className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
<div className="bg-primary-fixed text-on-primary-fixed p-6 rounded-2xl flex flex-col justify-between h-40 shadow-sm border border-primary-fixed-dim/20">
<div className="flex justify-between items-start">
<span className="material-symbols-outlined text-3xl" data-icon="event_available">event_available</span>
<span className="text-xs font-bold uppercase tracking-widest opacity-70">Appointments</span>
</div>
<div>
<p className="text-4xl font-headline font-extrabold">12</p>
<p className="text-sm font-medium opacity-80">Remaining today</p>
</div>
</div>
<div className="bg-surface-container-lowest p-6 rounded-2xl flex flex-col justify-between h-40 shadow-sm border border-outline-variant/10">
<div className="flex justify-between items-start">
<span className="material-symbols-outlined text-3xl text-tertiary" data-icon="emergency">emergency</span>
<span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Emergency</span>
</div>
<div>
<p className="text-4xl font-headline font-extrabold text-on-surface">02</p>
<p className="text-sm font-medium text-on-surface-variant">Pending cases</p>
</div>
</div>
<div className="bg-surface-container-lowest p-6 rounded-2xl flex flex-col justify-between h-40 shadow-sm border border-outline-variant/10">
<div className="flex justify-between items-start">
<span className="material-symbols-outlined text-3xl text-primary" data-icon="stars">stars</span>
<span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Rating</span>
</div>
<div>
<div className="flex items-baseline gap-1">
<p className="text-4xl font-headline font-extrabold text-on-surface">4.9</p>
<span className="material-symbols-outlined text-sm text-yellow-500" data-icon="star" data-weight="fill">star</span>
</div>
<p className="text-sm font-medium text-on-surface-variant">Patient satisfaction</p>
</div>
</div>
</section>
{/* Notifications Panel (Tall) */}
<section className="lg:col-span-4 lg:row-span-2 bg-surface-container-low rounded-3xl p-8 flex flex-col gap-6">
<div className="flex items-center justify-between">
<h2 className="text-xl font-headline font-bold text-on-surface">Recent Alerts</h2>
<span className="bg-error-container text-on-error-container px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">3 New</span>
</div>
<div className="space-y-4 overflow-y-auto max-h-[500px] pr-2">
<div className="bg-surface-container-lowest p-4 rounded-xl border-l-4 border-error flex gap-3">
<span className="material-symbols-outlined text-error" data-icon="warning">warning</span>
<div>
<p className="text-sm font-bold text-on-surface">Lab results ready</p>
<p className="text-xs text-on-surface-variant mt-1">Patient: Marcus Thorne (ID: 4492)</p>
<p className="text-[10px] text-slate-400 mt-2">2 minutes ago</p>
</div>
</div>
<div className="bg-surface-container-lowest p-4 rounded-xl border-l-4 border-primary flex gap-3">
<span className="material-symbols-outlined text-primary" data-icon="mail">mail</span>
<div>
<p className="text-sm font-bold text-on-surface">Consultation Request</p>
<p className="text-xs text-on-surface-variant mt-1">Elena Vance requested a follow-up.</p>
<p className="text-[10px] text-slate-400 mt-2">1 hour ago</p>
</div>
</div>
<div className="bg-surface-container-lowest p-4 rounded-xl border-l-4 border-slate-300 flex gap-3 opacity-80">
<span className="material-symbols-outlined text-slate-400" data-icon="check_circle">check_circle</span>
<div>
<p className="text-sm font-bold text-on-surface">Prescription Signed</p>
<p className="text-xs text-on-surface-variant mt-1">Refill approved for Sarah Jenkins.</p>
<p className="text-[10px] text-slate-400 mt-2">3 hours ago</p>
</div>
</div>
</div>
</section>
{/* Appointment Schedule (List View) */}
<section className="lg:col-span-8 bg-surface-container-lowest rounded-3xl p-8 shadow-sm border border-outline-variant/10">
<div className="flex items-center justify-between mb-8">
<div className="flex items-baseline gap-3">
<h2 className="text-2xl font-headline font-extrabold text-on-surface">Daily Schedule</h2>
<span className="text-sm text-on-surface-variant font-medium">Monday, June 12</span>
</div>
<div className="flex gap-2">
<button className="p-2 rounded-lg bg-surface-container-low text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined" data-icon="chevron_left">chevron_left</span>
</button>
<button className="p-2 rounded-lg bg-surface-container-low text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined" data-icon="chevron_right">chevron_right</span>
</button>
</div>
</div>
<div className="space-y-6">
{/* Appointment Item */}
<div className="flex flex-col md:flex-row md:items-center gap-4 p-4 rounded-2xl hover:bg-surface-container-low transition-colors group">
<div className="min-w-[80px]">
<p className="text-lg font-headline font-bold text-primary">09:30</p>
<p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">45 Mins</p>
</div>
<div className="flex-1 flex items-center gap-4">
<div className="w-12 h-12 rounded-xl bg-secondary-container overflow-hidden">
<img alt="Patient Sarah" className="w-full h-full object-cover" data-alt="Modern high-resolution portrait of a woman in her 30s with gentle features and a slight smile against a neutral studio background." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQicGR8R0LB4og38UVym2P4TPzJ2M9ofutrDqe4Vk5zPIGlasNVzJTbzzDvkL8ab0SsDxoNPop6tJa36O5ifBg0dSkBrUPz0uR42ExNqmC0DryALQohXEqhmU_ZDGK3r9z5u5F73Wt0E9Z8XQBPCwiZO7RBp-Uj29aOMdlxgc24uvP2TMkagFx-_TtrR4PvkGaQjeIX8a2s2z2ojLJ5XLpDcjHXaPSuMqfiy8WLywRWkwn9MjeZvdV2ZCdSVw9kGvXla8xlpjbC3wD"/>
</div>
<div>
<h4 className="font-bold text-on-surface">Sarah Jenkins</h4>
<p className="text-xs text-on-surface-variant">Post-op follow up • Cardiology</p>
</div>
</div>
<div className="flex items-center gap-3">
<span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">In-Person</span>
<button className="opacity-0 group-hover:opacity-100 p-2 text-primary hover:bg-primary/10 rounded-full transition-all">
<span className="material-symbols-outlined" data-icon="open_in_new">open_in_new</span>
</button>
</div>
</div>
{/* Appointment Item */}
<div className="flex flex-col md:flex-row md:items-center gap-4 p-4 rounded-2xl hover:bg-surface-container-low transition-colors group">
<div className="min-w-[80px]">
<p className="text-lg font-headline font-bold text-primary">10:45</p>
<p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">30 Mins</p>
</div>
<div className="flex-1 flex items-center gap-4">
<div className="w-12 h-12 rounded-xl bg-secondary-container overflow-hidden">
<img alt="Patient David" className="w-full h-full object-cover" data-alt="Close-up headshot of an elderly man with a kind face and silver hair, captured in natural daylight with soft shadows." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkB3UBxcng7nkw8Yzgfy9CLpbPzF7ygBZNOCuIKGQxfgtEhlFGJipgivxAU7bcRLIAEgktJdgUOfDVSGQYXTgiAQsjZEdPOAJ0Bhbl1MhoHmtkhy9q_RagUEtUmzpRke6TnPp1EP8BO5tXt72bzjVRVVfKiyFFP-mK8URtPEfX51uGXO0v8TX2Ma5tj8PUOsdofAIQneeimzWOXSVnom2p11Ct9iqOAXReurTkBpGcBWpE9O3-sjEYNAU87Od_luDK2BceZBJrFvYg"/>
</div>
<div>
<h4 className="font-bold text-on-surface">David Miller</h4>
<p className="text-xs text-on-surface-variant">Routine Checkup • General</p>
</div>
</div>
<div className="flex items-center gap-3">
<span className="bg-primary-fixed text-on-primary-fixed-variant px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">Tele-health</span>
<button className="opacity-0 group-hover:opacity-100 p-2 text-primary hover:bg-primary/10 rounded-full transition-all">
<span className="material-symbols-outlined" data-icon="videocam">videocam</span>
</button>
</div>
</div>
</div>
</section>
{/* Patient Quick Access */}
<section className="lg:col-span-12 bg-white rounded-3xl p-8 border border-outline-variant/10">
<div className="flex items-center justify-between mb-8">
<h2 className="text-2xl font-headline font-extrabold text-on-surface">Active Patients</h2>
<button className="text-primary font-bold text-sm hover:underline">View All Patients</button>
</div>
<div className="flex gap-8 overflow-x-auto pb-4 scrollbar-hide">
{/* Patient Card */}
<div className="flex-shrink-0 flex flex-col items-center gap-3 w-32 group cursor-pointer">
<div className="w-20 h-20 rounded-full p-1 border-2 border-transparent group-hover:border-primary transition-all">
<img alt="Patient" className="w-full h-full object-cover rounded-full shadow-lg" data-alt="High-contrast studio portrait of a young man with glasses and a friendly smile, clean lighting on a grey background." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3vS2IHWYrqqXPB1Wo6DrRaMpj1z4ewlFJylf_0jz4-q63s56q0mTrWVCXgqmH7xIKjtKOH7zLjqGWQ0Gtrx2C9H_3Yq_fzVAC5MDpWkrzxO3Ohinpc39tVBel1N_QFtqQdyQmCyPPjOVsldm4qK6tZzUdSTpk2IzBIB4W459uoCWHKGfDJpbVUJr766klCPwnzW3eIRxDviTRTVYn1UjcnOPIy12yGFDTvtdu7P7Izm65oLA-ziRyyilLco37czAr5iFDCOPV7RRo"/>
</div>
<div className="text-center">
<p className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">James Wilson</p>
<p className="text-[10px] text-on-surface-variant font-medium">Critical</p>
</div>
</div>
{/* Patient Card */}
<div className="flex-shrink-0 flex flex-col items-center gap-3 w-32 group cursor-pointer">
<div className="w-20 h-20 rounded-full p-1 border-2 border-transparent group-hover:border-primary transition-all">
<img alt="Patient" className="w-full h-full object-cover rounded-full shadow-lg" data-alt="Modern close-up of a smiling young woman with dark hair against a soft blue bokeh background." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKylcW5FSfdOBYgqLm9bO7EF60w7HV2KHU91UB1L7bCTv6aXAkfyL_xTdNaD0pDXKTEF7Ar0XxaZ88MA5cqa_Anc84rl6gQOHGVTnmIxXJFIcV9_5us9BCs1gerfI-ljSs7_lhlb7T3nYxTEk_vuMq6gYihvOUBNR1H2HrJEQD3xHWeQztnuJzmF_VMrOfWf7gjBkU363upPkjbN9ZyeqMp8w6ccOD-4XFNjYYA99YM8XM9Ys0bZtuU-htisxT6-nFKcvCG1ABAsG-"/>
</div>
<div className="text-center">
<p className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">Anna Chen</p>
<p className="text-[10px] text-on-surface-variant font-medium">Stable</p>
</div>
</div>
{/* Patient Card */}
<div className="flex-shrink-0 flex flex-col items-center gap-3 w-32 group cursor-pointer">
<div className="w-20 h-20 rounded-full p-1 border-2 border-transparent group-hover:border-primary transition-all">
<img alt="Patient" className="w-full h-full object-cover rounded-full shadow-lg" data-alt="Candid street portrait of a man with a beard looking thoughtful, warm golden hour lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXTlyjUD5tUl-fXCmuahGRPWBsSrYaoha2I-SVZJUq_E3fSmEUyfRBDUw2vxJbFymIeAycTMQ7Jr5roA0VL9ZLYjetkcL0BsRVovSMetBYQgnwuF3OxhtS0oQ1tjMW0xzVlNPxnW8mrsEw1WFevMy_Ne--SBPCIGa8BnVxeAijuiSX0Ba--BhAs_5JHpzC9T_xTxlLZNz_hJf2V9KRvP21V3buhBLeWJBJ-N0sRcYBqEUibpdRoTtvd3lE5MxiynwKPws6N02Bn4Kr"/>
</div>
<div className="text-center">
<p className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">Robert Fox</p>
<p className="text-[10px] text-on-surface-variant font-medium">Recovering</p>
</div>
</div>
{/* Patient Card */}
<div className="flex-shrink-0 flex flex-col items-center gap-3 w-32 group cursor-pointer">
<div className="w-20 h-20 rounded-full p-1 border-2 border-transparent group-hover:border-primary transition-all">
<img alt="Patient" className="w-full h-full object-cover rounded-full shadow-lg" data-alt="Professional headshot of a woman with braided hair and a confident gaze, soft window lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEwhM9UqLhi4t9XWid4eWMgLPB48IiOPc7BczEPfMCKyoHUE_I8OBI-E9J-YD47uFXWJjtMgoQQb80XXINeBLL6c23fILKplUk-T-kKXG8ren_3bJlRV28UhYcgT2y1RD_aMryRdfT9H9gZJr7eoEYtJ0A4weXMZSlakUKpdUaCxYndH6wYJYEZ57Qn2-rvRbFoVWHwvWdaCLssrDo68XcOZsGED9mWQBxFgdiSPBp4Pisv0fw9qGe_Y5DuLRrvFxP9s_gqr9WE_iB"/>
</div>
<div className="text-center">
<p className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">Lina Sane</p>
<p className="text-[10px] text-on-surface-variant font-medium">Monitoring</p>
</div>
</div>
{/* Patient Card */}
<div className="flex-shrink-0 flex flex-col items-center gap-3 w-32 group cursor-pointer">
<div className="w-20 h-20 rounded-full p-1 border-2 border-transparent group-hover:border-primary transition-all">
<img alt="Patient" className="w-full h-full object-cover rounded-full shadow-lg" data-alt="Close-up of an older man with grey beard and glasses, high-detail texture of skin and hair, bright lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeUc8AaaF8n4ZkofBaPa_yOotejIDWC7u38IsM3SRpp_0WjSalG14ij4kcvyP9OHTBhxb5iYyLYfoyZjPJ2KbSjCLnfeDzUwWx8RPkk2jurnqTWoPpJq8G7eDXa7vLTEoLxY4fOcCMEZ2fEq5j_jnkRcjwPD6B1KHXdzjIcsfBKpjQoAfCgkKLDBXNdt4z56yur35Sk6u_oNxTK_DDtKTK1RkOZ0A5ssy-2ffF8xo2CFET2YyAqAsVDuUpK9uZYa9KWCSay8kVjvmz"/>
</div>
<div className="text-center">
<p className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">Arthur Dent</p>
<p className="text-[10px] text-on-surface-variant font-medium">Follow-up</p>
</div>
</div>
</div>
</section>
</div>
</div>
{/* Footer */}
<footer className="w-full py-12 mt-auto bg-slate-50 border-t border-slate-200/50">
<div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4">
<p className="font-inter text-xs tracking-wide text-slate-400">© 2024 Clinical Ethereal. Secure Healthcare Systems.</p>
<div className="flex gap-6">
<a className="font-inter text-xs tracking-wide text-slate-400 hover:text-blue-500 transition-colors" href="#">Privacy Policy</a>
<a className="font-inter text-xs tracking-wide text-slate-400 hover:text-blue-500 transition-colors" href="#">Terms of Service</a>
<a className="font-inter text-xs tracking-wide text-slate-400 hover:text-blue-500 transition-colors" href="#">HIPAA Compliance</a>
<a className="font-inter text-xs tracking-wide text-slate-400 hover:text-blue-500 transition-colors" href="#">Contact Support</a>
</div>
</div>
</footer>
{/* Bottom Navigation for Mobile */}
<nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-200/50 flex justify-around items-center py-4 z-50">
<a className="text-blue-700 flex flex-col items-center gap-1" href="#">
<span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
<span className="text-[10px] font-bold">Home</span>
</a>
<a className="text-slate-400 flex flex-col items-center gap-1" href="#">
<span className="material-symbols-outlined" data-icon="calendar_today">calendar_today</span>
<span className="text-[10px] font-bold">Schedule</span>
</a>
<div className="-mt-12 bg-primary w-14 h-14 rounded-full flex items-center justify-center text-white shadow-lg shadow-primary/20 border-4 border-white">
<span className="material-symbols-outlined text-3xl" data-icon="add">add</span>
</div>
<a className="text-slate-400 flex flex-col items-center gap-1" href="#">
<span className="material-symbols-outlined" data-icon="group">group</span>
<span className="text-[10px] font-bold">Patients</span>
</a>
<a className="text-slate-400 flex flex-col items-center gap-1" href="#">
<span className="material-symbols-outlined" data-icon="person">person</span>
<span className="text-[10px] font-bold">Profile</span>
</a>
</nav>
</main>

    </>
  );
}
