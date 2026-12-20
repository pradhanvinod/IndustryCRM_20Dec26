'use client';

import { useMemo, useState } from 'react';
import type { ElementType } from 'react';
import {
  Activity, AlertTriangle, ArrowDownRight, ArrowUpRight, Bell, Boxes, BriefcaseBusiness,
  CalendarDays, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, CircleHelp,
  ClipboardCheck, Clock3, Command, CreditCard, Factory, FileBarChart, FileText,
  Gauge, Hammer, LayoutDashboard, Menu, Package, Plus, Search, Settings, ShieldCheck,
  ShoppingCart, Truck, Users, Wallet, Wrench, X, Target, ChartNoAxesCombined,
  Building2, UserRound, Sparkles, MoreHorizontal, CircleDollarSign
} from 'lucide-react';

type Module = { name: string; icon: ElementType; group: string; status?: string };
const modules: Module[] = [
  {name:'Executive Overview',icon:LayoutDashboard,group:'WORKSPACE'},
  {name:'Sales & CRM',icon:BriefcaseBusiness,group:'COMMERCIAL'},
  {name:'Customers',icon:Users,group:'COMMERCIAL'},
  {name:'Quotations',icon:FileText,group:'COMMERCIAL'},
  {name:'Customer Orders',icon:ShoppingCart,group:'COMMERCIAL'},
  {name:'Design & Development',icon:Command,group:'OPERATIONS'},
  {name:'Production Management',icon:Factory,group:'OPERATIONS'},
  {name:'Quality Management',icon:ClipboardCheck,group:'OPERATIONS'},
  {name:'Dispatch Management',icon:Truck,group:'OPERATIONS'},
  {name:'Finance & Accounts',icon:Wallet,group:'CONTROL'},
  {name:'Inventory',icon:Boxes,group:'CONTROL'},
  {name:'Procurement',icon:Package,group:'CONTROL'},
  {name:'Manpower & HR',icon:UserRound,group:'CONTROL'},
  {name:'Machine Management',icon:Wrench,group:'CONTROL'},
  {name:'Marketing & ROI',icon:Target,group:'INSIGHTS'},
  {name:'Business Performance',icon:ChartNoAxesCombined,group:'INSIGHTS'},
  {name:'AI Business Analyst',icon:Sparkles,group:'INSIGHTS',status:'Planned'},
  {name:'Reports & Exports',icon:FileBarChart,group:'ADMIN'},
  {name:'Notifications',icon:Bell,group:'ADMIN'},
  {name:'Settings & Administration',icon:Settings,group:'ADMIN'},
];
const kpis = [
  {label:'Revenue',value:'₹18.4L',change:'+12.8%',up:true,icon:CircleDollarSign,color:'blue',note:'vs previous month'},
  {label:'Order booking',value:'₹24.6L',change:'+8.2%',up:true,icon:ShoppingCart,color:'violet',note:'vs previous month'},
  {label:'Active orders',value:'28',change:'4 urgent',up:false,icon:ClipboardCheck,color:'amber',note:'across all stages'},
  {label:'Gross margin',value:'26.4%',change:'+2.1%',up:true,icon:Activity,color:'green',note:'vs previous month'},
];
const monthly = [42,55,48,68,60,76,63,86,72,91,79,100];
const stages = [{name:'Design & Development',value:78,color:'#6f9ce8'},{name:'Forging & Production',value:64,color:'#2869c8'},{name:'Quality & Dispatch',value:42,color:'#16a37a'}];
const orders = [
  {id:'ABC-2026-041',customer:'Apex Engineering Pvt. Ltd.',product:'Forged coupling assembly',due:'22 Dec 2026',stage:'Production',progress:72,priority:'High'},
  {id:'ABC-2026-038',customer:'Precision Motion Systems',product:'Custom drive shaft',due:'23 Dec 2026',stage:'Quality',progress:91,priority:'Medium'},
  {id:'ABC-2026-045',customer:'Vertex Industrial Works',product:'Hydraulic flange set',due:'26 Dec 2026',stage:'Design',progress:28,priority:'Normal'},
  {id:'ABC-2026-033',customer:'Northern Auto Components',product:'Forged steel bracket',due:'19 Dec 2026',stage:'Dispatch',progress:100,priority:'High'},
];
const money = (n:number) => `₹${n.toFixed(1)}L`;

export default function Home() {
  const [active, setActive] = useState('Executive Overview');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [period, setPeriod] = useState('This financial year');
  const [search, setSearch] = useState('');
  const [showQuick, setShowQuick] = useState(false);
  const grouped = useMemo(() => modules.filter(m => m.name.toLowerCase().includes(search.toLowerCase())), [search]);
  const activeModule = modules.find(m => m.name === active);

  return <main className="app-shell">
    <aside className={`sidebar ${collapsed?'collapsed':''} ${mobileNav?'mobile-open':''}`}>
      <div className="brand"><div className="brand-mark"><Factory size={21}/></div>{!collapsed && <div className="brand-copy"><strong>ABC INDUSTRIES</strong><span>BUSINESS COMMAND CENTRE</span></div>}<button className="collapse-btn" onClick={()=>setCollapsed(!collapsed)} aria-label="Toggle sidebar"><ChevronLeft size={16}/></button></div>
      <div className="workspace-chip"><div className="workspace-icon"><Building2 size={16}/></div>{!collapsed && <><div><b>ABC Industries</b><small>Manufacturing</small></div><ChevronDown size={14}/></>}</div>
      {!collapsed && <div className="nav-search"><Search size={15}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Find a module..."/><kbd>⌘ K</kbd></div>}
      <nav className="side-nav">
        {['WORKSPACE','COMMERCIAL','OPERATIONS','CONTROL','INSIGHTS','ADMIN'].map(group=>{
          const items=grouped.filter(m=>m.group===group); if(!items.length)return null;
          return <div className="nav-group" key={group}>{!collapsed&&<div className="nav-label">{group}</div>}{items.map(item=>{const Icon=item.icon;return <button key={item.name} className={`nav-item ${active===item.name?'active':''}`} onClick={()=>{setActive(item.name);setMobileNav(false)}} title={collapsed?item.name:undefined}><Icon size={17}/>{!collapsed&&<><span>{item.name}</span>{item.status&&<i className="nav-tag">Soon</i>}</>}</button>})}</div>
        })}
      </nav>
      {!collapsed && <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><b>Need a hand?</b><p>Explore the guide to get the most out of your workspace.</p><button onClick={()=>setActive('Reports & Exports')}>View getting started <ChevronRight size={13}/></button></div><div className="user-row"><div className="avatar">VP</div><div><b>Workspace Admin</b><small>Owner / Director</small></div><MoreHorizontal size={18}/></div></div>}
    </aside>

    <section className="main-area">
      <header className="topbar"><div className="top-left"><button className="mobile-menu" onClick={()=>setMobileNav(!mobileNav)}><Menu size={20}/></button><div className="breadcrumb">Workspace <ChevronRight size={14}/><b>{active}</b></div></div><div className="top-actions"><div className="period-select"><CalendarDays size={15}/><select value={period} onChange={e=>setPeriod(e.target.value)}><option>This financial year</option><option>This month</option><option>Last month</option><option>This quarter</option></select><ChevronDown size={13}/></div><button className="icon-btn notification-btn" aria-label="Notifications" onClick={()=>setActive('Notifications')}><Bell size={18}/><i/></button><div className="top-divider"/><button className="profile-btn"><div className="avatar small">VP</div><ChevronDown size={14}/></button></div></header>
      <div className="page-content">
        {active==='Executive Overview' ? <>
          <div className="page-heading"><div><div className="eyebrow">MONDAY, 21 DECEMBER 2026 <span className="live-dot"/> OVERVIEW</div><h1>Good evening, Vinod <span className="wave">✦</span></h1><p>Here&apos;s what&apos;s happening across your business today.</p></div><div className="heading-actions"><button className="btn-secondary" onClick={()=>setActive('Reports & Exports')}><FileBarChart size={16}/> Reports</button><div className="quick-wrap"><button className="btn-primary" onClick={()=>setShowQuick(!showQuick)}><Plus size={17}/> Quick create <ChevronDown size={14}/></button>{showQuick&&<div className="quick-menu">{['New customer','Create quotation','Add customer order','Log production'].map(x=><button key={x} onClick={()=>{setActive(x.includes('customer')?'Customers':x.includes('quotation')?'Quotations':'Production Management');setShowQuick(false)}}>{x}</button>)}</div>}</div></div></div>
          <div className="demo-banner"><div className="demo-icon"><ShieldCheck size={16}/></div><div><b>Preview workspace</b><span>Illustrative figures are shown so you can review the interface. Connect Supabase and load verified company records before using this dashboard for decisions.</span></div><span className="demo-pill">DEMO DATA</span></div>
          <div className="section-top"><div><h2>Business snapshot</h2><p>Key indicators for {period.toLowerCase()}</p></div><button className="text-button" onClick={()=>setActive('Business Performance')}>View all metrics <ArrowUpRight size={14}/></button></div>
          <div className="kpi-grid">{kpis.map(k=>{const Icon=k.icon;return <div className="kpi-card" key={k.label}><div className="kpi-top"><span>{k.label}</span><div className={`kpi-icon ${k.color}`}><Icon size={17}/></div></div><div className="kpi-value">{k.value}</div><div className="kpi-foot"><span className={k.up?'positive':'neutral'}>{k.up?<ArrowUpRight size={13}/>:<AlertTriangle size={13}/>} {k.change}</span><span>{k.note}</span></div></div>})}</div>
          <div className="analytics-grid">
            <div className="panel revenue-panel"><div className="panel-head"><div><h3>Revenue overview</h3><p>Monthly revenue performance</p></div><button className="more-btn"><MoreHorizontal size={19}/></button></div><div className="revenue-total"><strong>₹1.42 Cr</strong><span className="positive"><ArrowUpRight size={14}/> 14.6%</span><small>vs previous financial year</small></div><div className="chart-wrap"><div className="y-labels"><span>₹20L</span><span>₹15L</span><span>₹10L</span><span>₹5L</span><span>₹0</span></div><div className="chart-area"><div className="grid-lines"><i/><i/><i/><i/><i/></div><div className="bars">{monthly.map((v,i)=><div className="bar-col" key={i}><div className="bar" style={{height:`${v}%`}}/><span>{['Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar'][i]}</span></div>)}</div></div></div><div className="chart-legend"><span><i className="legend-dot blue-dot"/> Current FY</span><span><i className="legend-dot pale-dot"/> Previous FY (comparison pending)</span></div></div>
            <div className="panel production-panel"><div className="panel-head"><div><h3>Department performance</h3><p>Illustrative target achievement</p></div><button className="more-btn"><MoreHorizontal size={19}/></button></div><div className="department-list">{stages.map(s=><div className="department-item" key={s.name}><div className="dept-line"><span>{s.name}</span><b>{s.value}%</b></div><div className="progress-track"><div style={{width:`${s.value}%`,background:s.color}}/></div></div>)}</div><div className="production-note"><div className="note-icon"><Activity size={17}/></div><div><b>Production insight</b><p>Connect daily production logs to calculate live achievement and identify bottlenecks.</p></div></div><button className="panel-link" onClick={()=>setActive('Production Management')}>Open production <ArrowUpRight size={14}/></button></div>
          </div>
          <div className="lower-grid"><div className="panel orders-panel"><div className="panel-head"><div><h3>Priority orders</h3><p>Track progress against committed delivery dates</p></div><button className="text-button" onClick={()=>setActive('Customer Orders')}>All orders <ArrowUpRight size={14}/></button></div><div className="table-scroll"><table><thead><tr><th>ORDER / CUSTOMER</th><th>STAGE</th><th>PROGRESS</th><th>DUE DATE</th><th>PRIORITY</th></tr></thead><tbody>{orders.map(o=><tr key={o.id}><td><b>{o.id}</b><span>{o.customer}</span></td><td><span className={`stage stage-${o.stage.toLowerCase()}`}>{o.stage}</span></td><td><div className="table-progress"><div><i style={{width:`${o.progress}%`}}/></div><small>{o.progress}%</small></div></td><td className="due-date">{o.due}</td><td><span className={`priority priority-${o.priority.toLowerCase()}`}><i/>{o.priority}</span></td></tr>)}</tbody></table></div></div>
            <div className="panel alerts-panel"><div className="panel-head"><div><h3>Attention needed</h3><p>Items requiring follow-up</p></div><span className="alert-count">3</span></div><div className="alert-list"><div className="alert-item"><div className="alert-symbol red"><AlertTriangle size={16}/></div><div><b>Delivery date passed</b><p>ABC-2026-033 · Northern Auto Components</p><small>Review dispatch confirmation</small></div><ChevronRight size={16}/></div><div className="alert-item"><div className="alert-symbol amber"><Clock3 size={16}/></div><div><b>Material availability check</b><p>ABC-2026-045 · Hydraulic flange set</p><small>Confirm raw material allocation</small></div><ChevronRight size={16}/></div><div className="alert-item"><div className="alert-symbol blue"><CreditCard size={16}/></div><div><b>Receivable follow-up</b><p>Customer payment review</p><small>Finance team · Verify due amount</small></div><ChevronRight size={16}/></div></div><button className="panel-link" onClick={()=>setActive('Notifications')}>View all alerts <ArrowUpRight size={14}/></button></div></div>
          <div className="footer-note"><span>ABC INDUSTRIES · BUSINESS COMMAND CENTRE</span><span>FY 2026–27 <i/> India Standard Time (IST)</span></div>
        </> : <ModulePage name={active} icon={activeModule?.icon ?? LayoutDashboard} onBack={()=>setActive('Executive Overview')}/>}
      </div>
    </section>
    {mobileNav&&<button className="mobile-scrim" onClick={()=>setMobileNav(false)} aria-label="Close navigation"/>}
  </main>;
}

function ModulePage({name,icon:Icon,onBack}:{name:string;icon:ElementType;onBack:()=>void}) {
  const [tab,setTab]=useState('Overview');
  const [notice,setNotice]=useState(false);
  const pending = ['AI Business Analyst','Procurement','Manpower & HR','Marketing & ROI','Reports & Exports','Notifications','Settings & Administration','Business Performance'];
  const isPending=pending.includes(name);
  return <div className="module-page"><div className="page-heading"><div><div className="eyebrow">BUSINESS MODULE</div><h1>{name}</h1><p>Manage and monitor {name.toLowerCase()} for ABC Industries.</p></div><button className="btn-secondary" onClick={onBack}><LayoutDashboard size={16}/> Back to overview</button></div><div className="module-tabs">{['Overview','Records','Activity'].map(t=><button key={t} className={tab===t?'selected':''} onClick={()=>setTab(t)}>{t}</button>)}</div><div className="module-placeholder"><div className="module-placeholder-icon"><Icon size={25}/></div><span className="eyebrow">{isPending?'ROADMAP MODULE':'FOUNDATION MODULE'}</span><h2>{isPending?'Implementation planned':'Module foundation'}</h2><p>{isPending?`${name} is included in the approved ABC Industries scope. Its workflows, permissions, validations and database-backed screens are not implemented in this starter package yet.`:`This starter establishes the navigation and application shell for ${name}. Connect the Supabase project and implement the module workflows before entering live business data.`}</p><div className="module-checks"><div><CheckCircle2 size={16}/> Navigation and responsive shell</div><div><CheckCircle2 size={16}/> Corporate Blue design system</div><div className="not-done"><Clock3 size={16}/> Live records, workflows and role permissions</div><div className="not-done"><Clock3 size={16}/> Module-specific validation and automated tests</div></div><button className="btn-primary" onClick={()=>setNotice(true)}> <Sparkles size={16}/> {notice?'Added to implementation list':'Mark for next development phase'}</button>{notice&&<small className="inline-confirm">This is a local preview action only; no task was saved to a server.</small>}</div><div className="module-footnote"><ShieldCheck size={15}/> Do not use this module for live operational decisions until its implementation and access controls have been tested.</div></div>
}
