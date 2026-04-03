
import Link from 'next/link';

export default function ChatPage() {
  return (
    <>
      
{/* Navigation Drawer (Shared Component) */}
<aside className="hidden md:flex flex-col h-screen w-72 fixed left-0 top-0 bg-slate-50 dark:bg-slate-950 p-6 space-y-2 z-40 transition-all duration-300 ease-out font-inter text-sm font-medium">
<div className="flex items-center gap-4 mb-8 px-2">
<img alt="Dr. Julian Vance" className="w-12 h-12 rounded-full border-2 border-primary-fixed" data-alt="Professional portrait of a male doctor in his 40s wearing a white clinical coat with a soft bokeh medical background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXAwqCv_gjprBu3Jgy7nCvpgUbIxxjAEKy9YUK1udSkDDmfXPuWQIXrQRcZNgRVlueFM0lpqmy3dwlBaSmh0tgND2-3BFPSIfqJcxl0zhk57e8hfsmwe--K3EuJIdCIZB3h1gtwdYEuwXrzE53qcLgaiymMIThHg6V67ZJ6JiCNyl_nv6q_poWcmvJFKN4eiKAfrmWEMCGOrJw54eLIAc6Y8Bu_MqewiPadlaYOrLI2Qr8pv0mWOnwKjYZgZXAK_7nBoJB2hl2VPhk"/>
<div>
<div className="text-on-surface font-bold text-sm">Dr. Julian Vance</div>
<div className="text-slate-500 text-xs">Chief of Surgery</div>
<div className="flex items-center gap-1 mt-1">
<span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
<span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Online</span>
</div>
</div>
</div>
<nav className="space-y-1">
<a className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 rounded-xl transition-colors" href="#">
<span className="material-symbols-outlined">dashboard</span>
<span>Overview</span>
</a>
<a className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 rounded-xl transition-colors" href="#">
<span className="material-symbols-outlined">calendar_today</span>
<span>Schedule</span>
</a>
<a className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 rounded-xl transition-colors" href="#">
<span className="material-symbols-outlined">group</span>
<span>Patients</span>
</a>
<a className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 rounded-xl transition-colors" href="#">
<span className="material-symbols-outlined">medication</span>
<span>Prescriptions</span>
</a>
<a className="flex items-center gap-3 px-4 py-3 bg-white text-blue-700 rounded-xl shadow-sm font-semibold" href="#">
<span className="material-symbols-outlined">forum</span>
<span>Consultations</span>
</a>
<a className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 rounded-xl transition-colors" href="#">
<span className="material-symbols-outlined">analytics</span>
<span>Analytics</span>
</a>
</nav>
</aside>
{/* Main Content Canvas */}
<main className="flex-1 md:ml-72 flex flex-col h-screen relative bg-surface-container-low">
{/* TopAppBar (Shared Component) */}
<header className="bg-white/70 backdrop-blur-xl docked full-width top-0 sticky z-30 shadow-[0_8px_40px_rgba(12,86,208,0.06)]">
<div className="max-w-[1440px] mx-auto flex justify-between items-center w-full px-8 py-4">
<div className="flex items-center gap-4">
<div className="md:hidden">
<span className="material-symbols-outlined text-on-surface">menu</span>
</div>
<div className="flex items-center gap-3">
<div className="relative">
<img alt="Dr. Julian Vance" className="w-10 h-10 rounded-full object-cover" data-alt="Headshot of a smiling professional doctor with stethoscope in a bright clinical setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAssUq1WwgAq28-yIPlv_E1iAjy_2fzsZ4dPJ7fuwx6uYbUpCR4_SEvKNZ9AybSlgZ2dxK6xnfzykMWA_OISBoR9kYsuW8wlk5M-Q5AcwR9BUbbdWhfYXihxI0orekdmTB8jv-14p98gmGw2JLHGAIlTz11eBK-pwFrw8w5yKeeWalnA6U8ahK-nZjx4fKyYIVSEpG9NXK1VB21QfZCGIz1TQsKzQRqDDzV-t4I6nJsX1k1y6c605KMGFoUdfKvfZvvhQCHqUTXVOxi"/>
<span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>
</div>
<div>
<h1 className="text-sm font-headline font-bold tracking-tight text-on-surface leading-tight">Dr. Julian Vance</h1>
<p className="text-xs text-slate-500 font-medium">Active Now</p>
</div>
</div>
</div>
<div className="flex items-center gap-2">
<button className="p-2.5 rounded-full hover:bg-slate-100 transition-colors text-slate-600">
<span className="material-symbols-outlined" style={{'fontVariationSettings':'\'FILL\' 0'}}>call</span>
</button>
<button className="p-2.5 rounded-full bg-primary text-white shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
<span className="material-symbols-outlined" style={{'fontVariationSettings':'\'FILL\' 1'}}>videocam</span>
</button>
<div className="h-6 w-px bg-slate-200 mx-2"></div>
<button className="p-2.5 rounded-full hover:bg-slate-100 transition-colors text-slate-600">
<span className="material-symbols-outlined">more_vert</span>
</button>
</div>
</div>
</header>
<div className="flex-1 flex flex-col md:flex-row overflow-hidden p-4 md:p-8 gap-6">
{/* Video Consultation Section (Left/Top) */}
<section className="flex-1 flex flex-col gap-6">
{/* Main Video Feed */}
<div className="relative flex-1 bg-slate-900 rounded-3xl overflow-hidden shadow-2xl group">
<img alt="Video Feed" className="w-full h-full object-cover opacity-90" data-alt="Professional high-definition video call view of a clinical office with soft natural lighting and medical diplomas on wall" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBL98WVcafxMSt9LihCbpoR4YjUhkSy7Jip7xxhFrJF_d82A3xjfAyRj3O6RgBgwdVTVwa34FooZX5R9wtY4CWTfwmGRJBQCqC4aHj2TQkn6aOnnsmt8O3SX_5fT2F0YFz_iXihp-_cLS0FEcSJLdJ7mDQG_lXBHy04kRA4A-ML0xHpNSRFp2h0ca7P9B7NsH1MY2QVK_DHj2QVDkaPNZCFaiGGFoxGXpAr-sZC0oKKycMcGQYM_Rt8Z4Qt3pCwSnyixSp45a-mWGzV"/>
{/* Participant Overlay (Patient/Self) */}
<div className="absolute top-6 right-6 w-32 h-44 md:w-48 md:h-64 bg-slate-800 rounded-2xl overflow-hidden border-2 border-white/20 shadow-xl">
<img alt="Patient View" className="w-full h-full object-cover" data-alt="Self-view portrait of a young patient in a home setting with soft window light, blurred background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnZ-Xb-mfsAal4-4d_odb7goJS6Ny3Gl6KEclQsUDacaFcldxfRnOty2uZa7BUGZ6N9LLKH-B84bWyuX3NEvvEw9RqnQWsdzOFVGfBzZdpi5RR0D5SJgbH8zI5RtEob6pbUX3IzZ5nhWsK0ukoKiAxhpOlS8Kz6e0SIZfEgpCsJ_PDhGVMXEMzVclzE3jVzyLLd-0jG3p0HWJ7eC8Z9KSlHN2sbgOiGoWGneXvz3WvF8t4dTHB_4pnugHVJYP39dGRmRNCwKBHBJeB"/>
<div className="absolute bottom-2 left-2 px-2 py-1 bg-black/40 backdrop-blur-md rounded-lg text-[10px] text-white font-medium">You</div>
</div>
{/* Bottom Control Bar (Floating) */}
<div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 px-6 py-3 bg-black/30 backdrop-blur-2xl rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
<button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors">
<span className="material-symbols-outlined text-sm">mic</span>
</button>
<button className="w-12 h-12 flex items-center justify-center rounded-full bg-error text-white hover:scale-110 active:scale-95 transition-all">
<span className="material-symbols-outlined">call_end</span>
</button>
<button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors">
<span className="material-symbols-outlined text-sm">screen_share</span>
</button>
</div>
<div className="absolute top-6 left-6 px-4 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-2">
<span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
<span className="text-xs text-white font-medium tracking-wide">REC 14:02</span>
</div>
</div>
{/* Call Metadata / Patient Snapshot (Mobile Hidden or Bottom Desktop) */}
<div className="hidden lg:grid grid-cols-3 gap-4 h-32">
<div className="bg-white rounded-2xl p-4 flex flex-col justify-center border border-slate-100 shadow-sm">
<span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest mb-1">Heart Rate</span>
<div className="flex items-baseline gap-2">
<span className="text-2xl font-headline font-bold text-primary">72</span>
<span className="text-xs text-slate-500">bpm</span>
</div>
</div>
<div className="bg-white rounded-2xl p-4 flex flex-col justify-center border border-slate-100 shadow-sm">
<span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest mb-1">Blood Oxygen</span>
<div className="flex items-baseline gap-2">
<span className="text-2xl font-headline font-bold text-primary">98</span>
<span className="text-xs text-slate-500">%</span>
</div>
</div>
<div className="bg-white rounded-2xl p-4 flex flex-col justify-center border border-slate-100 shadow-sm">
<span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest mb-1">Duration</span>
<div className="flex items-baseline gap-2">
<span className="text-2xl font-headline font-bold text-primary">00:45</span>
<span className="text-xs text-slate-500">min</span>
</div>
</div>
</div>
</section>
{/* Chat / Messaging Section (Right) */}
<section className="w-full md:w-[400px] bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col overflow-hidden">
{/* Chat Header */}
<div className="px-6 py-4 border-b border-slate-50 flex items-center justify-between">
<span className="text-sm font-bold text-on-surface">Consultation Chat</span>
<span className="px-2 py-1 bg-primary-fixed text-on-primary-fixed-variant text-[10px] font-bold rounded-md uppercase">Secure P2P</span>
</div>
{/* Message Area */}
<div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide bg-slate-50/30">
{/* System Message */}
<div className="flex flex-col items-center gap-2">
<span className="text-[10px] bg-slate-200/50 text-slate-500 px-3 py-1 rounded-full font-medium">Session started at 10:30 AM</span>
</div>
{/* Doctor Message */}
<div className="flex items-start gap-3">
<img alt="Doctor" className="w-8 h-8 rounded-full mt-1" data-alt="Headshot of a doctor" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHRB64OGQbc_QTgVBVPCCghtzCBJYQY-Mutpx-gu05LfxJtoCpbCy60ezhmqoxgZHzarXmNEWMZWnScyHJ4jwqA2WkJPAV46G8hV39X2WBvJKffUK0TXyDfojPaKwa8T6Tk9uE0KF0lOC-K5GZHWSWKV2qFVTysVIKT82Y2vSkCe2YIK1FTAHjDV0BfeTD9dObDIVq0VQszO3akoyIKLDHAdPAYjsLiym5OpLPq8VDWV6wZ-HuHjVFlZWJ3ih3-HH10vAhcdctb3i2"/>
<div className="max-w-[80%]">
<div className="bg-primary text-white px-4 py-3 rounded-2xl rounded-tl-none shadow-sm text-sm leading-relaxed">
                Hello, I've reviewed your latest blood tests. Everything looks within the normal range, but I'd like to discuss the iron levels.
              </div>
<span className="text-[10px] text-slate-400 mt-1 inline-block">10:32 AM</span>
</div>
</div>
{/* Patient Message */}
<div className="flex items-start gap-3 flex-row-reverse">
<div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-500 mt-1">JD</div>
<div className="max-w-[80%] flex flex-col items-end">
<div className="bg-white border border-slate-100 text-on-surface px-4 py-3 rounded-2xl rounded-tr-none shadow-sm text-sm leading-relaxed">
                That's good to hear. I've been feeling a bit more tired than usual though. Is that related?
              </div>
<span className="text-[10px] text-slate-400 mt-1 inline-block">10:34 AM</span>
</div>
</div>
{/* File Attachment */}
<div className="flex items-start gap-3">
<img alt="Doctor" className="w-8 h-8 rounded-full mt-1" data-alt="Headshot of a doctor" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFD2LIWJ-Au-DBEfO-c5s89qOgtZmothDh31xti_rtT8DcCW9rQZXq3oamScYyjYSonwRwa-ysKREm1bcKPj9Qc97161bEf77bhwPHrjrrgqJQgW6fn23IBmL_zdlTl9WkV1DRA2-NVlou8rneFLEGdRY8AIfhMBItApPVyZX9538OAXrvHHH500fN1zJvQxRFp_O-oNlDuZuteHzVDkg4WL3ITX7StbWbpt5ynoimakCOUptH9NunracHDsOPDyMENXYnOtM4zf-A"/>
<div className="max-w-[80%]">
<div className="bg-white border border-slate-100 p-2 rounded-2xl rounded-tl-none shadow-sm">
<div className="flex items-center gap-3 p-2 bg-slate-50 rounded-xl border border-slate-100">
<div className="w-10 h-10 bg-primary-fixed rounded-lg flex items-center justify-center text-primary">
<span className="material-symbols-outlined">description</span>
</div>
<div className="flex-1 min-w-0">
<p className="text-xs font-bold truncate">Lab_Results_Oct24.pdf</p>
<p className="text-[10px] text-slate-500">2.4 MB • PDF Document</p>
</div>
<button className="text-primary p-1">
<span className="material-symbols-outlined text-xl">download</span>
</button>
</div>
<p className="text-sm px-2 pt-3 pb-1 text-on-surface">Please refer to page 2 for the detailed breakdown of the iron panel.</p>
</div>
<span className="text-[10px] text-slate-400 mt-1 inline-block">10:35 AM</span>
</div>
</div>
{/* Patient Message Typing Placeholder */}
<div className="flex items-center gap-1 text-slate-400">
<div className="w-1 h-1 bg-slate-400 rounded-full animate-bounce"></div>
<div className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{'animationDelay':'0.2s'}}></div>
<div className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{'animationDelay':'0.4s'}}></div>
<span className="text-[10px] ml-1 font-medium italic">Dr. Vance is typing...</span>
</div>
</div>
{/* Chat Input Area */}
<div className="p-6 bg-white border-t border-slate-50">
<div className="relative group">
<div className="flex items-center gap-2 p-1.5 bg-slate-50 rounded-3xl border border-slate-200 focus-within:border-primary/30 focus-within:bg-white transition-all">
<button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-200 transition-colors text-slate-500">
<span className="material-symbols-outlined">add</span>
</button>
<input className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 px-1 placeholder:text-slate-400" placeholder="Type your message..." type="text"/>
<button className="w-10 h-10 flex items-center justify-center rounded-full bg-primary text-white shadow-md shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
<span className="material-symbols-outlined">send</span>
</button>
</div>
</div>
<div className="mt-3 flex items-center justify-between px-2">
<div className="flex gap-4">
<button className="text-slate-400 hover:text-primary transition-colors">
<span className="material-symbols-outlined text-lg">mood</span>
</button>
<button className="text-slate-400 hover:text-primary transition-colors">
<span className="material-symbols-outlined text-lg" style={{'fontVariationSettings':'\'FILL\' 1'}}>image</span>
</button>
</div>
<p className="text-[10px] text-slate-400 font-medium">Shift + Enter for new line</p>
</div>
</div>
</section>
</div>
{/* Mobile Footer Navigation */}
<div className="md:hidden fixed bottom-0 left-0 right-0 bg-white shadow-[0_-10px_30px_rgba(0,0,0,0.05)] px-6 py-3 flex justify-between items-center z-50">
<button className="flex flex-col items-center gap-1 text-slate-400">
<span className="material-symbols-outlined">dashboard</span>
<span className="text-[10px]">Home</span>
</button>
<button className="flex flex-col items-center gap-1 text-slate-400">
<span className="material-symbols-outlined">calendar_today</span>
<span className="text-[10px]">Appts</span>
</button>
<button className="flex flex-col items-center gap-1 text-blue-600">
<span className="material-symbols-outlined" style={{'fontVariationSettings':'\'FILL\' 1'}}>forum</span>
<span className="text-[10px] font-bold">Chat</span>
</button>
<button className="flex flex-col items-center gap-1 text-slate-400">
<span className="material-symbols-outlined">person</span>
<span className="text-[10px]">Profile</span>
</button>
</div>
</main>
{/* Footer (Shared Component) */}
<footer className="hidden lg:block w-full py-12 mt-auto border-t border-slate-200/50 bg-slate-50 ml-72">
<div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4">
<div className="text-lg font-bold text-slate-900 dark:text-white">Clinical Ethereal</div>
<p className="font-inter text-xs tracking-wide text-slate-400">© 2024 Clinical Ethereal. Secure Healthcare Systems.</p>
<div className="flex gap-6">
<a className="text-slate-400 hover:text-slate-600 font-inter text-xs" href="#">Privacy Policy</a>
<a className="text-slate-400 hover:text-slate-600 font-inter text-xs" href="#">Terms of Service</a>
<a className="text-slate-400 hover:text-slate-600 font-inter text-xs" href="#">HIPAA Compliance</a>
</div>
</div>
</footer>

    </>
  );
}
