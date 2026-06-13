import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit3, Search, X, Download, Phone, Package, TrendingUp } from 'lucide-react';
const A='#f97316',SK='ofc_v1',SS='ofc_s1',SO='ofc_o1';
type S='Pending'|'Confirmed'|'Shipped'|'Delivered'|'Cancelled';
interface Order{id:string;orderNo:string;customer:string;phone:string;product:string;amount:number;status:S;date:string;followUpDate:string;notes:string;isSample?:boolean;}
function ld<T>(k:string,fb:T):T{try{const v=localStorage.getItem(k);return v?JSON.parse(v):fb;}catch{return fb;}}
function sv<T>(k:string,v:T){localStorage.setItem(k,JSON.stringify(v));}
function uid(){return Math.random().toString(36).slice(2,10);}
function fmt(n:number){return '$'+n.toFixed(2);}
const SAMPLE:Order[]=[
  {id:'1',orderNo:'ORD-001',customer:'Sarah Mitchell',phone:'+1 555-0101',product:'Wireless Earbuds',amount:79.99,status:'Delivered',date:'2026-06-01',followUpDate:'',notes:'',isSample:true},
  {id:'2',orderNo:'ORD-002',customer:'James Parker',phone:'+1 555-0102',product:'Phone Stand',amount:19.99,status:'Shipped',date:'2026-06-03',followUpDate:'2026-06-10',notes:'Customer wants tracking link',isSample:true},
  {id:'3',orderNo:'ORD-003',customer:'Emma Wilson',phone:'+1 555-0103',product:'Smart Watch',amount:149.99,status:'Confirmed',date:'2026-06-05',followUpDate:'2026-06-07',notes:'Verify address before shipping',isSample:true},
  {id:'4',orderNo:'ORD-004',customer:'Tom Brown',phone:'+1 555-0104',product:'Laptop Bag',amount:45.99,status:'Pending',date:'2026-06-06',followUpDate:'2026-06-06',notes:'Call to confirm order',isSample:true},
  {id:'5',orderNo:'ORD-005',customer:'Lisa Chen',phone:'+1 555-0105',product:'USB-C Cable',amount:12.99,status:'Cancelled',date:'2026-06-02',followUpDate:'',notes:'Customer changed mind',isSample:true},
];
const STATUS_STYLE:Record<S,string>={Pending:'bg-yellow-100 text-yellow-700',Confirmed:'bg-blue-100 text-blue-700',Shipped:'bg-purple-100 text-purple-700',Delivered:'bg-green-100 text-green-700',Cancelled:'bg-red-100 text-red-700'};
const STATUSES:S[]=['Pending','Confirmed','Shipped','Delivered','Cancelled'];
export default function App(){
  const [orders,setOrders]=useState<Order[]>(()=>ld(SK,[]));
  const [ob,setOb]=useState(()=>ld(SO,false));
  const [pg,setPg]=useState('dashboard');
  const [q,setQ]=useState('');
  const [sf,setSf]=useState<S|'all'>('all');
  const [modal,setModal]=useState(false);
  const [edit,setEdit]=useState<Order|null>(null);
  const [theme,setTheme]=useState(()=>ld(SS,{theme:'system'}).theme);
  const blank={orderNo:'',customer:'',phone:'',product:'',amount:0,status:'Pending' as S,date:new Date().toISOString().split('T')[0],followUpDate:'',notes:''};
  const [form,setForm]=useState(blank);
  const [nextN,setNextN]=useState(()=>ld('ofc_n',6));
  useEffect(()=>{sv(SK,orders);},[orders]);
  useEffect(()=>{const el=document.documentElement;theme==='dark'?el.classList.add('dark'):theme==='light'?el.classList.remove('dark'):(window.matchMedia('(prefers-color-scheme: dark)').matches?el.classList.add('dark'):el.classList.remove('dark'));sv(SS,{theme});},[theme]);
  const start=(s:boolean)=>{if(s)setOrders(SAMPLE);setOb(true);sv(SO,true);};
  const openNew=()=>{setEdit(null);setForm({...blank,orderNo:`ORD-${String(nextN).padStart(3,'0')}`});setModal(true);};
  const openEdit=(o:Order)=>{setEdit(o);setForm({orderNo:o.orderNo,customer:o.customer,phone:o.phone,product:o.product,amount:o.amount,status:o.status,date:o.date,followUpDate:o.followUpDate,notes:o.notes});setModal(true);};
  const save=()=>{const o:Order={id:edit?.id||uid(),...form};setOrders(p=>edit?p.map(x=>x.id===edit.id?o:x):[o,...p]);if(!edit)setNextN(n=>{const nn=n+1;sv('ofc_n',nn);return nn;});setModal(false);};
  const del=(id:string)=>setOrders(p=>p.filter(o=>o.id!==id));
  const hasSample=orders.some(o=>o.isSample);
  const stats={total:orders.length,revenue:orders.filter(o=>o.status==='Delivered').reduce((s,o)=>s+o.amount,0),pending:orders.filter(o=>o.status==='Pending').length,followups:orders.filter(o=>o.followUpDate&&o.followUpDate<=new Date().toISOString().split('T')[0]&&o.status!=='Delivered'&&o.status!=='Cancelled').length};
  const filtered=orders.filter(o=>{const qq=q.toLowerCase();return(!qq||o.customer.toLowerCase().includes(qq)||o.orderNo.toLowerCase().includes(qq)||o.product.toLowerCase().includes(qq))&&(sf==='all'||o.status===sf);});
  const exportCSV=()=>{const r=orders.map(o=>[o.orderNo,o.customer,o.phone,o.product,o.amount,o.status,o.date].join(','));const el=document.createElement('a');el.href='data:text/csv;charset=utf-8,'+encodeURIComponent('Order#,Customer,Phone,Product,Amount,Status,Date\n'+r.join('\n'));el.download='orders.csv';el.click();};
  if(!ob)return(<div className="min-h-screen flex items-center justify-center p-6" style={{background:`linear-gradient(135deg,${A},#c2410c)`}}><div className="max-w-xl w-full text-center"><div className="text-6xl mb-4">📦</div><h1 className="text-3xl font-bold text-white mb-2">Order Follow-up CRM</h1><p className="text-orange-100 mb-8">Track orders, follow-ups, delivery status, and customer notes in one place.</p><div className="grid grid-cols-2 gap-4 text-left"><button onClick={()=>start(false)} className="bg-white/10 hover:bg-white/20 border-2 border-white/30 rounded-2xl p-6 text-white"><div className="text-2xl mb-2">📋</div><div className="font-semibold">Start Empty</div></button><button onClick={()=>start(true)} className="bg-white rounded-2xl p-6 text-left hover:bg-orange-50"><div className="text-2xl mb-2">✨</div><div className="font-semibold" style={{color:A}}>Explore Sample Workspace</div><div className="text-gray-500 text-sm mt-1">5 sample orders preloaded</div><div className="text-gray-400 text-xs mt-2">Clearly labelled · Remove anytime</div></button></div><p className="text-orange-300 text-xs mt-4">One-time paid app · No subscription · Fully unlocked</p></div></div>);
  const Nav=({id,lb}:{id:string;lb:string})=>(<button onClick={()=>setPg(id)} className={`px-3 py-2 rounded-xl text-sm font-medium ${pg===id?'text-white':'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`} style={pg===id?{backgroundColor:A}:{}}>{lb}</button>);
  return(<div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white">
    <header className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-lg text-white flex items-center justify-center" style={{backgroundColor:A}}>📦</div><nav className="flex gap-1"><Nav id="dashboard" lb="Dashboard"/><Nav id="orders" lb="Orders"/><Nav id="followups" lb="Follow-ups"/><Nav id="settings" lb="Settings"/><Nav id="help" lb="Help"/></nav></div>
      <div className="flex items-center gap-2"><button onClick={()=>setTheme((t:string)=>t==='dark'?'light':'dark')} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500">{theme==='dark'?'☀️':'🌙'}</button><button onClick={openNew} className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium" style={{backgroundColor:A}}><Plus size={15}/>New Order</button></div>
    </header>
    <main className="max-w-5xl mx-auto p-6 space-y-6">
      {pg==='dashboard'&&<>
        {hasSample&&<div className="flex items-center justify-between bg-amber-50 dark:bg-amber-900/20 border border-amber-200 rounded-xl px-4 py-3"><span className="text-amber-700 dark:text-amber-400 text-sm">✦ Sample workspace loaded</span><button onClick={()=>setOrders(p=>p.filter(o=>!o.isSample))} className="text-xs text-amber-600 underline">Remove</button></div>}
        <div className="grid grid-cols-4 gap-4">
          {[{l:'Total Orders',v:stats.total,e:'📦'},{l:'Revenue',v:fmt(stats.revenue),e:'💰'},{l:'Pending',v:stats.pending,e:'⏳'},{l:'Follow-ups Due',v:stats.followups,e:'📞'}].map(s=><div key={s.l} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-5"><div className="text-2xl mb-2">{s.e}</div><div className="text-2xl font-bold">{s.v}</div><div className="text-sm text-gray-500">{s.l}</div></div>)}
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
          <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between"><span className="font-semibold">Recent Orders</span><button onClick={()=>setPg('orders')} className="text-sm underline" style={{color:A}}>View all</button></div>
          {orders.slice(0,5).map(o=><div key={o.id} className="flex items-center gap-4 px-5 py-3.5 border-b border-gray-50 dark:border-gray-800 last:border-0"><div className="flex-1"><div className="flex items-center gap-2"><span className="font-medium text-sm">{o.orderNo}</span><span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_STYLE[o.status]}`}>{o.status}</span>{o.isSample&&<span className="text-xs bg-amber-100 text-amber-700 px-1.5 rounded">✦</span>}</div><p className="text-xs text-gray-400">{o.customer} · {o.product}</p></div><span className="font-semibold text-sm">{fmt(o.amount)}</span></div>)}
          {orders.length===0&&<div className="py-10 text-center text-gray-400"><Package size={32} className="mx-auto mb-2"/><p>No orders yet</p><button onClick={openNew} className="mt-3 px-4 py-2 rounded-xl text-white text-sm" style={{backgroundColor:A}}>Add First Order</button></div>}
        </div>
      </>}
      {pg==='orders'&&<>
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-48"><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search orders…" className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none"/></div>
          <select value={sf} onChange={e=>setSf(e.target.value as any)} className="px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm"><option value="all">All</option>{STATUSES.map(s=><option key={s}>{s}</option>)}</select>
          <button onClick={exportCSV} className="flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm"><Download size={14}/>CSV</button>
        </div>
        {filtered.length===0?<div className="text-center py-16"><div className="text-5xl mb-4">📦</div><p className="font-semibold text-lg mb-5">No orders found</p><button onClick={openNew} className="px-5 py-2.5 rounded-xl text-white font-medium" style={{backgroundColor:A}}>Add Order</button></div>:
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 divide-y divide-gray-50 dark:divide-gray-800">
          {filtered.map(o=><div key={o.id} className="flex items-center gap-4 px-5 py-4">
            <div className="flex-1 min-w-0"><div className="flex items-center gap-2 flex-wrap"><span className="font-medium text-sm">{o.orderNo}</span><span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_STYLE[o.status]}`}>{o.status}</span>{o.isSample&&<span className="text-xs bg-amber-100 text-amber-700 px-1.5 rounded">✦ Sample</span>}</div><p className="text-xs text-gray-400">{o.customer} · {o.product} · {o.date}</p>{o.notes&&<p className="text-xs text-gray-500 mt-0.5 italic">{o.notes}</p>}</div>
            <div className="text-right"><div className="font-bold">{fmt(o.amount)}</div>{o.followUpDate&&<div className="text-xs text-orange-500">📞 {o.followUpDate}</div>}</div>
            <div className="flex gap-1"><button onClick={()=>openEdit(o)} className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-400"><Edit3 size={15}/></button><button onClick={()=>del(o.id)} className="p-1.5 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-500"><Trash2 size={15}/></button></div>
          </div>)}
        </div>}
      </>}
      {pg==='followups'&&<>
        <h2 className="font-semibold text-lg">Follow-ups Due</h2>
        {orders.filter(o=>o.followUpDate&&o.status!=='Delivered'&&o.status!=='Cancelled').sort((a,b)=>a.followUpDate.localeCompare(b.followUpDate)).length===0?
        <div className="text-center py-12 text-gray-400"><Phone size={32} className="mx-auto mb-2"/><p>No follow-ups scheduled</p></div>:
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 divide-y divide-gray-50 dark:divide-gray-800">
          {orders.filter(o=>o.followUpDate&&o.status!=='Delivered'&&o.status!=='Cancelled').sort((a,b)=>a.followUpDate.localeCompare(b.followUpDate)).map(o=><div key={o.id} className="flex items-center gap-4 px-5 py-4">
            <div className="flex-1"><div className="flex items-center gap-2"><span className="font-medium text-sm">{o.customer}</span><span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_STYLE[o.status]}`}>{o.status}</span></div><p className="text-xs text-gray-400">{o.orderNo} · {o.product} · {fmt(o.amount)}</p><p className="text-xs text-gray-600 dark:text-gray-300 mt-0.5">{o.notes}</p></div>
            <div className="text-right"><div className="font-medium text-sm">{o.phone}</div><div className="text-xs text-orange-500">📅 {o.followUpDate}</div></div>
          </div>)}
        </div>}
      </>}
      {pg==='settings'&&<div className="max-w-lg space-y-4"><div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-5"><h3 className="font-semibold mb-3">Theme</h3><div className="flex gap-2">{['light','dark','system'].map(t=><button key={t} onClick={()=>setTheme(t)} className={`px-4 py-2 rounded-xl border text-sm capitalize ${theme===t?'text-white border-transparent':'border-gray-200 dark:border-gray-700'}`} style={theme===t?{backgroundColor:A}:{}}>{t}</button>)}</div></div><div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-5"><h3 className="font-semibold mb-3">Sample Workspace</h3><div className="flex gap-2">{!hasSample&&<button onClick={()=>setOrders(p=>{const f=p.filter(o=>!o.isSample);return[...f,...SAMPLE];})} className="px-4 py-2 rounded-xl border border-gray-200 text-sm">Load Sample Data</button>}{hasSample&&<button onClick={()=>setOrders(p=>p.filter(o=>!o.isSample))} className="px-4 py-2 rounded-xl bg-red-50 text-red-600 text-sm">Remove Sample Data</button>}</div></div><div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-5"><h3 className="font-semibold mb-2">About</h3><p className="text-sm text-gray-500">Order Follow-up CRM · v1.0</p><p className="text-sm text-green-600 mt-1">✓ One-time paid app · No subscription · Fully unlocked</p></div></div>}
      {pg==='help'&&<div className="max-w-2xl space-y-3">{[['How do I add an order?','Click New Order at the top. Fill in customer details, product, amount and status. Add a follow-up date if you need to call back.'],['What is the Follow-ups page?','Shows all orders that have a follow-up date set and are not yet Delivered or Cancelled — sorted by date.'],['Can I export orders?','Yes — use the CSV export button on the Orders page.'],['Is my data private?','All data is stored locally on your device. Nothing is sent anywhere.']].map(([qq,a],i)=><div key={i} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-5"><p className="font-medium text-sm mb-1">{qq}</p><p className="text-sm text-gray-500">{a}</p></div>)}</div>}
    </main>
    {modal&&<div className="fixed inset-0 z-50 flex items-center justify-center p-4"><div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={()=>setModal(false)}/><div className="relative w-full max-w-lg bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-6 max-h-[90vh] overflow-y-auto">
      <div className="flex items-center justify-between mb-5"><h3 className="text-lg font-semibold">{edit?'Edit Order':'New Order'}</h3><button onClick={()=>setModal(false)} className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-400"><X size={18}/></button></div>
      <div className="grid grid-cols-2 gap-3">
        {[{l:'Order #',k:'orderNo'},{l:'Customer Name',k:'customer'},{l:'Phone',k:'phone'},{l:'Product',k:'product'}].map(({l,k})=><div key={k}><label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1.5">{l}</label><input value={form[k as keyof typeof form] as string} onChange={e=>setForm((f:any)=>({...f,[k]:e.target.value}))} className="w-full px-3.5 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none"/></div>)}
        <div><label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1.5">Amount ($)</label><input type="number" value={form.amount} onChange={e=>setForm((f:any)=>({...f,amount:+e.target.value}))} className="w-full px-3.5 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none"/></div>
        <div><label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1.5">Status</label><select value={form.status} onChange={e=>setForm((f:any)=>({...f,status:e.target.value}))} className="w-full px-3.5 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm">{STATUSES.map(s=><option key={s}>{s}</option>)}</select></div>
        <div><label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1.5">Order Date</label><input type="date" value={form.date} onChange={e=>setForm((f:any)=>({...f,date:e.target.value}))} className="w-full px-3.5 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm"/></div>
        <div><label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1.5">Follow-up Date</label><input type="date" value={form.followUpDate} onChange={e=>setForm((f:any)=>({...f,followUpDate:e.target.value}))} className="w-full px-3.5 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm"/></div>
        <div className="col-span-2"><label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1.5">Notes</label><textarea value={form.notes} onChange={e=>setForm((f:any)=>({...f,notes:e.target.value}))} rows={2} className="w-full px-3.5 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm resize-none"/></div>
        <div className="col-span-2 flex gap-3"><button onClick={()=>setModal(false)} className="flex-1 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm">Cancel</button><button onClick={save} className="flex-1 py-2.5 rounded-xl text-white text-sm font-medium" style={{backgroundColor:A}}>Save Order</button></div>
      </div>
    </div></div>}
  </div>);
}
