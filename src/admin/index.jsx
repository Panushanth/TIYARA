import React,{useState,useEffect} from 'react';
import {LayoutDashboard,CarFront,Layers,Wallet,Users,CalendarDays,MessageSquare,Calculator,Images,Globe,Wrench,Newspaper,Languages,ChartNoAxesCombined,Shield,Settings,Menu,Sun,Moon,Bell} from 'lucide-react';
import Overview from './pages/Overview';import Reports from './pages/Reports';
import VehiclesPage from "./pages/Vehicles";
import CategoriesPage from "./pages/Categories";
import SalesPage from "./pages/Sales";
import CustomersPage from "./pages/Customers";
import BookingsPage from "./pages/Bookings";
import EnquiriesPage from "./pages/Enquiries";
import FinancePage from "./pages/Finance";
import GalleryPage from "./pages/Gallery";
import WebsitePage from "./pages/Website";
import ServicesPage from "./pages/Services";
import NewsPage from "./pages/News";
import TranslationsPage from "./pages/Translations";
import StaffPage from "./pages/Staff";
import SettingsPage from "./pages/Settings";
import './Admin.css';
const nav=[["Overview",LayoutDashboard],["Vehicles",CarFront],["Categories",Layers],["Sales",Wallet],["Customers",Users],["Bookings",CalendarDays],["Enquiries",MessageSquare],["Finance",Calculator],["Gallery",Images],["Website CMS",Globe],["Services",Wrench],["News & Offers",Newspaper],["Translations",Languages],["Reports",ChartNoAxesCombined],["Staff",Shield],["Settings",Settings]];
const pages={Overview,Reports,"Vehicles":VehiclesPage,"Categories":CategoriesPage,"Sales":SalesPage,"Customers":CustomersPage,"Bookings":BookingsPage,"Enquiries":EnquiriesPage,"Finance":FinancePage,"Gallery":GalleryPage,"Website CMS":WebsitePage,"Services":ServicesPage,"News & Offers":NewsPage,"Translations":TranslationsPage,"Staff":StaffPage,"Settings":SettingsPage};
const seed={Vehicles:[{id:1,Name:'Toyota Land Cruiser 300',Brand:'Toyota',Year:2024,Price:89500000,Status:'Available'},{id:2,Name:'BMW X5',Brand:'BMW',Year:2023,Price:72900000,Status:'Reserved'}],Categories:[{id:1,Name:'SUV',Status:'Active'},{id:2,Name:'Sedan',Status:'Active'}],Settings:[{id:1,Name:'Company name',Value:'TIYARA Motors'},{id:2,Name:'Currency',Value:'LKR'}]};
function load(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
export default function AdminDashboard(){const [db,setDb]=useState(()=>({...seed,...load('ty-data',{})})),[dark,setDark]=useState(()=>load('ty-dark',false)),[page,setPage]=useState('Overview'),[collapsed,setCollapsed]=useState(false),[notice,setNotice]=useState('');useEffect(()=>{try{localStorage.setItem('ty-data',JSON.stringify(db));localStorage.setItem('ty-dark',JSON.stringify(dark))}catch{setNotice('Browser storage full. Latest changes may not persist.')}},[db,dark]);const Page=pages[page];return <div className={'ta-root '+(dark?'ta-dark':'')}><aside className={'ta-side '+(collapsed?'ta-small':'')}><div className="ta-brand">TI<span>Y</span>ARA<small>MOTORS / ADMIN</small></div>{nav.map(([n,I],i)=><React.Fragment key={n}>{[0,8,13].includes(i)&&<div className="ta-group">{i===0?'DEALERSHIP':i===8?'WEBSITE CONTENT':'SYSTEM'}</div>}<button title={n} className={page===n?'selected':''} onClick={()=>setPage(n)}><I size={19}/><span>{n}</span></button></React.Fragment>)}</aside><div className="ta-main"><div className="ta-top"><button aria-label="Toggle sidebar" onClick={()=>setCollapsed(!collapsed)}><Menu/></button><b>Dealership workspace</b><div className="ta-spacer"/><button aria-label="Switch theme" onClick={()=>setDark(!dark)}>{dark?<Sun/>:<Moon/>}</button><button aria-label="Notifications" onClick={()=>setNotice('Local demo: no live notifications')}><Bell/></button><span className="ta-avatar">AD</span></div><div className="ta-content">{notice&&<div className="ta-notice">{notice}<button onClick={()=>setNotice('')}>Dismiss</button></div>}<Page key={page} db={db} setDb={setDb} go={setPage}/><div className="ta-footer">TIYARA MOTORS · Local frontend workspace</div></div></div></div>}
