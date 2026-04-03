
import Link from 'next/link';

export default function AdminPage() {
  return (
    <>
      
{/* Top Navigation */}
<header className="bg-white/70 backdrop-blur-xl docked full-width top-0 sticky z-50 shadow-[0_8px_40px_rgba(12,86,208,0.06)]">
<div className="flex justify-between items-center w-full px-8 py-4 max-w-[1440px] mx-auto">
<div className="flex items-center gap-4">
<span className="text-xl font-extrabold tracking-tighter text-blue-800">Clinical Ethereal</span>
<span className="bg-primary/10 text-primary text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded-full">Admin Panel</span>
</div>
<div className="flex items-center gap-6">
<div className="hidden md:flex items-center gap-4">
<span className="text-slate-500 font-medium hover:bg-slate-100/50 transition-colors px-3 py-1 rounded-lg cursor-pointer">Support</span>
<span className="text-slate-500 font-medium hover:bg-slate-100/50 transition-colors px-3 py-1 rounded-lg cursor-pointer">Documentation</span>
</div>
<div className="flex items-center gap-3 pl-6 border-l border-outline-variant/30">
<button className="material-symbols-outlined text-on-surface-variant hover:bg-slate-100/50 p-2 rounded-full transition-colors" data-icon="notifications">notifications</button>
<div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden ring-2 ring-primary/20">
<img alt="Admin Avatar" data-alt="professional portrait of a hospital administrator in a modern clinical setting with soft natural light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPFhXaHN-T7-x53-cBgTPISBfGNZrktd2q8nPKr-zzjcUNK1WKtB-yfdBjS5zPTeaNY5D7xJ9FM_nhXE9l9msUj6ap_6QKFl-A8tQLO04qhoF6LutEIJpq23mjQABijOLARKyCoQZT4lyUvY9jOaiHKshEs-w4QTno2J4WSZzVQN2hTqu4d5AqTb3wqODGt_QvfBZM24mtbyBn13W08IX8a7mZT-xrngxbdDCOPjjCb0r0NtKsfYCnTMj20ETk6sxDXelMVY6nAibK"/>
</div>
</div>
</div>
</div>
</header>
<div className="flex">
{/* Sidebar Navigation */}
<aside className="hidden lg:flex flex-col h-[calc(100vh-72px)] w-72 fixed left-0 top-[72px] bg-slate-50 p-6 space-y-2">
<div className="mb-8 p-4 bg-white rounded-xl shadow-sm">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-white">
<span className="material-symbols-outlined" data-icon="admin_panel_settings">admin_panel_settings</span>
</div>
<div>
<p className="font-bold text-sm text-on-surface">System Admin</p>
<p className="text-[10px] text-slate-500 font-medium">V1.2.40-PRODUCTION</p>
</div>
</div>
</div>
<nav className="space-y-1">
<a className="bg-white text-blue-700 rounded-xl shadow-sm font-semibold flex items-center gap-3 px-4 py-3 group" href="#">
<span className="material-symbols-outlined text-blue-700" data-icon="dashboard">dashboard</span>
<span className="text-sm">Overview</span>
</a>
<a className="text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-300 rounded-xl flex items-center gap-3 px-4 py-3" href="#">
<span className="material-symbols-outlined" data-icon="group">group</span>
<span className="text-sm font-medium">Users</span>
</a>
<a className="text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-300 rounded-xl flex items-center gap-3 px-4 py-3" href="#">
<span className="material-symbols-outlined" data-icon="calendar_today">calendar_today</span>
<span className="text-sm font-medium">Appointments</span>
</a>
<a className="text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-300 rounded-xl flex items-center gap-3 px-4 py-3" href="#">
<span className="material-symbols-outlined" data-icon="medication">medication</span>
<span className="text-sm font-medium">Prescriptions</span>
</a>
<a className="text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-300 rounded-xl flex items-center gap-3 px-4 py-3" href="#">
<span className="material-symbols-outlined" data-icon="analytics">analytics</span>
<span className="text-sm font-medium">Analytics</span>
</a>
<div className="pt-4 mt-4 border-t border-slate-200">
<a className="text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-300 rounded-xl flex items-center gap-3 px-4 py-3" href="#">
<span className="material-symbols-outlined" data-icon="settings">settings</span>
<span className="text-sm font-medium">System Settings</span>
</a>
</div>
</nav>
</aside>
{/* Main Content Area */}
<main className="flex-1 lg:ml-72 p-8 min-h-screen">
<div className="max-w-6xl mx-auto space-y-8">
{/* Page Header */}
<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
<div>
<h1 className="font-headline text-3xl font-extrabold tracking-tight text-on-surface">Dashboard</h1>
<p className="text-on-surface-variant font-medium mt-1">Welcome back, system performance is optimal.</p>
</div>
<div className="flex gap-3">
<button className="bg-surface-container-high text-on-secondary-container px-5 py-2.5 rounded-full font-semibold text-sm hover:opacity-90 transition-all active:scale-95">Download Report</button>
<button className="bg-gradient-to-br from-primary to-primary-container text-white px-5 py-2.5 rounded-full font-semibold text-sm shadow-[0_8px_20px_rgba(12,86,208,0.2)] hover:opacity-90 transition-all active:scale-95 flex items-center gap-2">
<span className="material-symbols-outlined text-lg" data-icon="add">add</span>
                            Add User
                        </button>
</div>
</div>
{/* Bento Analytics Grid */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
{/* Stat Card 1 */}
<div className="bg-white p-8 rounded-xl shadow-[0_8px_40px_rgba(12,86,208,0.06)] relative overflow-hidden group">
<div className="relative z-10">
<p className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-2">Total Users</p>
<h3 className="text-4xl font-extrabold text-on-surface tracking-tighter">1,240</h3>
<div className="mt-4 flex items-center gap-2 text-emerald-600 text-xs font-bold bg-emerald-50 px-2 py-1 rounded-full w-fit">
<span className="material-symbols-outlined text-sm" data-icon="trending_up">trending_up</span>
                                +12% this month
                            </div>
</div>
<div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform duration-500">
<span className="material-symbols-outlined text-9xl" data-icon="group">group</span>
</div>
</div>
{/* Stat Card 2 */}
<div className="bg-white p-8 rounded-xl shadow-[0_8px_40px_rgba(12,86,208,0.06)] relative overflow-hidden group">
<div className="relative z-10">
<p className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-2">Appointments</p>
<h3 className="text-4xl font-extrabold text-on-surface tracking-tighter">850</h3>
<div className="mt-4 flex items-center gap-2 text-primary text-xs font-bold bg-primary/5 px-2 py-1 rounded-full w-fit">
<span className="material-symbols-outlined text-sm" data-icon="event_available">event_available</span>
                                94% Completion
                            </div>
</div>
<div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform duration-500">
<span className="material-symbols-outlined text-9xl" data-icon="calendar_month">calendar_month</span>
</div>
</div>
{/* Stat Card 3 */}
<div className="bg-white p-8 rounded-xl shadow-[0_8px_40px_rgba(12,86,208,0.06)] relative overflow-hidden group">
<div className="relative z-10">
<p className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-2">Active Doctors</p>
<h3 className="text-4xl font-extrabold text-on-surface tracking-tighter">45</h3>
<div className="mt-4 flex items-center gap-2 text-tertiary text-xs font-bold bg-tertiary/5 px-2 py-1 rounded-full w-fit">
<span className="material-symbols-outlined text-sm" data-icon="verified_user">verified_user</span>
                                8 Pending Review
                            </div>
</div>
<div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform duration-500">
<span className="material-symbols-outlined text-9xl" data-icon="medical_services">medical_services</span>
</div>
</div>
</div>
{/* Table Section */}
<div className="bg-white rounded-xl shadow-[0_8px_40px_rgba(12,86,208,0.06)] overflow-hidden">
<div className="p-8 border-b border-slate-50">
<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
<h2 className="font-headline text-xl font-bold text-on-surface">User Management</h2>
<div className="flex flex-wrap gap-3 w-full md:w-auto">
<div className="relative w-full md:w-64">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg" data-icon="search">search</span>
<input className="w-full bg-surface-container-low border-none rounded-full pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/20" placeholder="Search by name or email..." type="text"/>
</div>
<select className="bg-surface-container-low border-none rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 font-medium text-on-surface-variant">
<option>All Roles</option>
<option>Doctors</option>
<option>Patients</option>
</select>
<button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 rounded-full transition-colors">
<span className="material-symbols-outlined text-lg" data-icon="filter_list">filter_list</span>
                                    Filters
                                </button>
</div>
</div>
</div>
<div className="overflow-x-auto no-scrollbar">
<table className="w-full text-left border-collapse">
<thead>
<tr className="bg-slate-50/50">
<th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">User Name</th>
<th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Role</th>
<th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Date Joined</th>
<th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
<th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Action</th>
</tr>
</thead>
<tbody className="divide-y divide-slate-100">
{/* Doctor Row 1 (Pending) */}
<tr className="hover:bg-slate-50/30 transition-colors group">
<td className="px-8 py-5">
<div className="flex items-center gap-4">
<div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-primary font-bold overflow-hidden">
<img alt="Dr. Alena" data-alt="portrait of a female medical doctor in clinical attire with a confident expression in a bright modern office" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHNxyApGj5coxtOfRV8h1agL8HsJJU9tkY7XRmvVqqbnlS_3ZSjDodwIIu6rV8I466vXC-1vO2dVImxYD9FQLVeFvmjvbvHFXZoblFEhKtGPJpF_y3shmfsAaD-RjgXdBuPVcDtDcrNHdXzJwkMAMZuB6gRqHEJ0OrhWOAKeOkQEsQnufBmyCy2Hah3cMVBsIJTokgEGo23snWtJUFuWzvpmpvqaWx5IOpqmz51pbjldZr781hSCclU2-hGROLmFLCBLYp3tvDkE05"/>
</div>
<div>
<p className="font-bold text-on-surface">Dr. Alena Gouse</p>
<p className="text-xs text-slate-500">alena.g@clinical.com</p>
</div>
</div>
</td>
<td className="px-8 py-5">
<span className="text-sm font-medium text-on-surface-variant bg-surface-container-high px-3 py-1 rounded-full">Cardiologist</span>
</td>
<td className="px-8 py-5 text-sm text-slate-500 font-medium">Oct 12, 2024</td>
<td className="px-8 py-5">
<div className="flex items-center gap-1.5 text-tertiary text-xs font-bold uppercase tracking-tight">
<span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                                            Pending
                                        </div>
</td>
<td className="px-8 py-5 text-right">
<button className="bg-primary text-white px-4 py-1.5 rounded-lg text-xs font-bold hover:opacity-90 transition-all shadow-sm">Approve</button>
</td>
</tr>
{/* Patient Row */}
<tr className="hover:bg-slate-50/30 transition-colors group">
<td className="px-8 py-5">
<div className="flex items-center gap-4">
<div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold overflow-hidden">
<img alt="John Smith" data-alt="candid close-up of a middle-aged man smiling with a friendly demeanor and natural lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHlUcmrMQ1RnEIc7_wPIS8gHKwXQV4NcamcNA-cbIkf9SPgN1HPEzWqODezkTPg4cXF08UYjcbF_h4wStoIAkD5DETYAS6dZ5y6Bl4hAUcsqogs6OSgVDBJ_u-nbUQUTHvhkcDeY42wQvx95iIlRV5cSQtdJKzzJ4fCDLBbKEBTqHYIE4LdSpMRh076wC4pDuSQZ7aHlNDEPxFR_cuKZ7iUrE0RRwmuvc-btrEaq8NOIIm13TgFkSwrYaSJq1HlQ3O2ayokwchXcXy"/>
</div>
<div>
<p className="font-bold text-on-surface">John Smith</p>
<p className="text-xs text-slate-500">jsmith.88@gmail.com</p>
</div>
</div>
</td>
<td className="px-8 py-5">
<span className="text-sm font-medium text-on-surface-variant bg-secondary-container px-3 py-1 rounded-full">Patient</span>
</td>
<td className="px-8 py-5 text-sm text-slate-500 font-medium">Oct 10, 2024</td>
<td className="px-8 py-5">
<div className="flex items-center gap-1.5 text-emerald-600 text-xs font-bold uppercase tracking-tight">
<span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                            Verified
                                        </div>
</td>
<td className="px-8 py-5 text-right">
<button className="text-slate-400 hover:text-primary transition-colors material-symbols-outlined" data-icon="more_vert">more_vert</button>
</td>
</tr>
{/* Doctor Row 2 (Verified) */}
<tr className="hover:bg-slate-50/30 transition-colors group">
<td className="px-8 py-5">
<div className="flex items-center gap-4">
<div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-primary font-bold overflow-hidden">
<img alt="Dr. Julian" data-alt="professional male doctor in white lab coat with stethoscope looking forward in a clean high-end clinic hallway" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNRHXT7jjBteaYksxnj02t3e-SlNL8ihKl9LHC4b01NZO_iZW2G12VVOsZMLGKxDP2BAlFeSwNwkmsT8ql6mAUgVQsdxrKWlErSqaS7CIca8g0qa4vu23kb4JN48FZs60GgDZodR_biI4GiJN47nBINOwEpko4NjBgPUdsE_SCbFrIOaGClDDBd46pjyTWt_66y_Xf0vufwEYVUKXmc68qQWRLaFp1JWe6q_UvykCNDx1OlHYTcIkVJxMsXeN_1ygcogJHTfvXI-Cj"/>
</div>
<div>
<p className="font-bold text-on-surface">Dr. Julian Vance</p>
<p className="text-xs text-slate-500">j.vance@clinical.com</p>
</div>
</div>
</td>
<td className="px-8 py-5">
<span className="text-sm font-medium text-on-surface-variant bg-surface-container-high px-3 py-1 rounded-full">Chief Surgeon</span>
</td>
<td className="px-8 py-5 text-sm text-slate-500 font-medium">Sep 28, 2024</td>
<td className="px-8 py-5">
<div className="flex items-center gap-1.5 text-emerald-600 text-xs font-bold uppercase tracking-tight">
<span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                            Verified
                                        </div>
</td>
<td className="px-8 py-5 text-right">
<button className="text-slate-400 hover:text-primary transition-colors material-symbols-outlined" data-icon="more_vert">more_vert</button>
</td>
</tr>
{/* Patient Row */}
<tr className="hover:bg-slate-50/30 transition-colors group">
<td className="px-8 py-5">
<div className="flex items-center gap-4">
<div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold overflow-hidden">
<img alt="Sarah Connor" data-alt="studio headshot of a professional young woman with a pleasant smile against a neutral gray background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcTooWRwaDbngJs7Y0vUI1VZFZp2WQTcV4-kW7cnTFJe0p7CQ668KAo8-hW3Db5RVmzLXscUNYCpTOTRUst8nLwOg9VB8_tJtO5JN3oiEnr-5h618_WupLi6fyg0wb1U2XwGoheZzKHRVPXJ5Dl7PWTFRfIhwukK-QfF34wN52kFbV_0o3XW-cGKcprVgXMsETPOuePvM8xNI_ng9kdXSGmbuKj7Og7aODhogLKFDWCcPTilueQgG7PNkOoZWs8wlZNMHNsqOtvEIz"/>
</div>
<div>
<p className="font-bold text-on-surface">Sarah Connor</p>
<p className="text-xs text-slate-500">s.connor@proton.me</p>
</div>
</div>
</td>
<td className="px-8 py-5">
<span className="text-sm font-medium text-on-surface-variant bg-secondary-container px-3 py-1 rounded-full">Patient</span>
</td>
<td className="px-8 py-5 text-sm text-slate-500 font-medium">Sep 22, 2024</td>
<td className="px-8 py-5">
<div className="flex items-center gap-1.5 text-emerald-600 text-xs font-bold uppercase tracking-tight">
<span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                            Verified
                                        </div>
</td>
<td className="px-8 py-5 text-right">
<button className="text-slate-400 hover:text-primary transition-colors material-symbols-outlined" data-icon="more_vert">more_vert</button>
</td>
</tr>
</tbody>
</table>
</div>
<div className="p-6 bg-slate-50 flex flex-col md:flex-row justify-between items-center gap-4">
<p className="text-sm text-slate-500 font-medium">Showing 1-10 of 1,240 users</p>
<div className="flex gap-2">
<button className="p-2 rounded-lg bg-white shadow-sm hover:bg-slate-100 transition-colors text-slate-400">
<span className="material-symbols-outlined text-lg" data-icon="chevron_left">chevron_left</span>
</button>
<button className="w-10 h-10 rounded-lg bg-primary text-white font-bold text-sm shadow-sm">1</button>
<button className="w-10 h-10 rounded-lg bg-white text-slate-600 font-bold text-sm hover:bg-slate-100 transition-colors">2</button>
<button className="w-10 h-10 rounded-lg bg-white text-slate-600 font-bold text-sm hover:bg-slate-100 transition-colors">3</button>
<button className="p-2 rounded-lg bg-white shadow-sm hover:bg-slate-100 transition-colors text-slate-400">
<span className="material-symbols-outlined text-lg" data-icon="chevron_right">chevron_right</span>
</button>
</div>
</div>
</div>
{/* Secondary Grid */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-20">
{/* Recent Activity */}
<div className="bg-white p-8 rounded-xl shadow-[0_8px_40px_rgba(12,86,208,0.06)]">
<div className="flex justify-between items-center mb-6">
<h2 className="font-headline text-lg font-bold text-on-surface">System Logs</h2>
<span className="text-xs font-bold text-primary bg-primary/5 px-2 py-1 rounded">Real-time</span>
</div>
<div className="space-y-6">
<div className="flex gap-4">
<div className="relative">
<div className="w-2 h-2 rounded-full bg-emerald-500 mt-2"></div>
<div className="absolute top-4 left-[3px] w-[2px] h-full bg-slate-100"></div>
</div>
<div>
<p className="text-sm font-bold text-on-surface">New Appointment Confirmed</p>
<p className="text-xs text-slate-400 font-medium mt-0.5">2 minutes ago • Patient: John Smith</p>
</div>
</div>
<div className="flex gap-4">
<div className="relative">
<div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
<div className="absolute top-4 left-[3px] w-[2px] h-full bg-slate-100"></div>
</div>
<div>
<p className="text-sm font-bold text-on-surface">Doctor Profile Updated</p>
<p className="text-xs text-slate-400 font-medium mt-0.5">15 minutes ago • Dr. Julian Vance</p>
</div>
</div>
<div className="flex gap-4">
<div className="relative">
<div className="w-2 h-2 rounded-full bg-tertiary mt-2"></div>
</div>
<div>
<p className="text-sm font-bold text-on-surface">System Backup Completed</p>
<p className="text-xs text-slate-400 font-medium mt-0.5">1 hour ago • Auto-process secure</p>
</div>
</div>
</div>
</div>
{/* Visual Data Teaser */}
<div className="bg-slate-900 text-white p-8 rounded-xl relative overflow-hidden flex flex-col justify-between group">
<div className="relative z-10">
<h2 className="font-headline text-xl font-bold mb-2">Network Health</h2>
<p className="text-slate-400 text-sm max-w-[240px]">All nodes are currently operational with 99.9% uptime.</p>
</div>
{/* Abstract Visual Graph Representation */}
<div className="mt-8 flex items-end gap-1.5 h-32 relative z-10">
<div className="w-full bg-primary-container/20 rounded-t-lg transition-all duration-700 h-1/2 group-hover:h-3/4"></div>
<div className="w-full bg-primary-container/40 rounded-t-lg transition-all duration-700 h-2/3 group-hover:h-full"></div>
<div className="w-full bg-primary-container/20 rounded-t-lg transition-all duration-700 h-3/4 group-hover:h-1/2"></div>
<div className="w-full bg-primary-container/40 rounded-t-lg transition-all duration-700 h-1/2 group-hover:h-2/3"></div>
<div className="w-full bg-primary-container/60 rounded-t-lg transition-all duration-700 h-full group-hover:h-3/4"></div>
<div className="w-full bg-primary-container/20 rounded-t-lg transition-all duration-700 h-2/3 group-hover:h-1/2"></div>
<div className="w-full bg-primary-container/40 rounded-t-lg transition-all duration-700 h-1/2 group-hover:h-3/4"></div>
<div className="w-full bg-primary-container/20 rounded-t-lg transition-all duration-700 h-3/4 group-hover:h-full"></div>
</div>
<div className="absolute right-0 top-0 w-64 h-64 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
</div>
</div>
</div>
</main>
</div>
{/* Footer */}
<footer className="w-full py-12 bg-slate-50 border-t border-slate-200/50">
<div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4">
<div>
<p className="text-lg font-bold text-slate-900">Clinical Ethereal</p>
<p className="font-inter text-xs tracking-wide text-slate-400">© 2024 Clinical Ethereal. Secure Healthcare Systems.</p>
</div>
<div className="flex flex-wrap justify-center gap-6">
<a className="font-inter text-xs tracking-wide text-slate-400 hover:text-slate-600 transition-colors" href="#">Privacy Policy</a>
<a className="font-inter text-xs tracking-wide text-slate-400 hover:text-slate-600 transition-colors" href="#">Terms of Service</a>
<a className="font-inter text-xs tracking-wide text-slate-400 hover:text-slate-600 transition-colors" href="#">HIPAA Compliance</a>
<a className="font-inter text-xs tracking-wide text-slate-400 hover:text-slate-600 transition-colors" href="#">Contact Support</a>
</div>
</div>
</footer>

    </>
  );
}
