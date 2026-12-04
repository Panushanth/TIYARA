import React, { useRef, useEffect, useState } from 'react';
import { Car, ArrowRight, Search, ShieldCheck, Phone, KeyRound, Wallet, Wrench, MapPin, ChevronLeft, ChevronRight, Headphones, MessageCircle, Handshake, CheckCircle2 } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import Car3D from '../../Car3D';
import './Home.css';

import { latestNews } from '../../data/news';
const asset = path => !path || /^(https?:|data:|blob:)/i.test(path) ? path : import.meta.env.BASE_URL + path.replace(/^\/?(?:TIYARA\/)?/, '');
function Count({value}){const [n,setN]=useState(0);const ref=useRef(null);useEffect(()=>{let frame;const observer=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;observer.disconnect();let start;const tick=t=>{start??=t;const f=Math.min(1,(t-start)/850);setN(Math.round(value*f));if(f<1)frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick)});observer.observe(ref.current);return()=>{observer.disconnect();cancelAnimationFrame(frame)}},[value]);return <strong ref={ref}>{n}</strong>}
function Journey(){return <section className="home-journey wrap"><span className="eyebrow">YOUR AUTOMOTIVE JOURNEY</span><h2>From Discovery <em>to the Drive.</em></h2><p>Five straightforward steps towards finding your next vehicle.</p><div className="home-journey-grid">{[[Search,'Discover','Explore our vehicle collection.','/vehicles'],[MessageCircle,'Connect','Discuss your requirements.','/contact'],[Handshake,'Choose','Review your vehicle options.','/vehicles'],[CheckCircle2,'Confirm','Confirm your vehicle selection.','/contact'],[KeyRound,'Drive','Take the next step.','/quote']].map(([Icon,title,desc,path],i)=><a href={'#'+path} key={title}><div><Icon size={30}/><b>0{i+1}</b></div><h3>{title}</h3><p>{desc}</p></a>)}</div></section>}
// Home page social links: configure the official URLs in your Vite .env file.
const heroSocialLinks = [
  { name: 'Facebook', color: '#1877f2', url: import.meta.env.VITE_FACEBOOK_URL, path: 'M14 21v-8h3l.5-4H14V7c0-1 .4-2 2-2h2V2h-3c-4 0-5 2-5 5v2H7v4h3v8z' },
  { name: 'Instagram', color: '#c13584', url: import.meta.env.VITE_INSTAGRAM_URL },
  { name: 'WhatsApp', color: '#25d366', url: import.meta.env.VITE_WHATSAPP_URL },
  { name: 'TikTok', color: '#111111', url: import.meta.env.VITE_TIKTOK_URL, path: 'M14 2h3c0 3 2 5 5 5v3c-2 0-4-.7-5-2v8a6 6 0 1 1-6-6v3a3 3 0 1 0 3 3z' },
 
];

function HomeSocialRail() {
  return (
    <nav className="tiyara-home-social" aria-label="TIYARA social media">
      {heroSocialLinks.map(({ name, color, url, path }) => {
        const configured = /^https:\/\//i.test(url || '');
        return (
          <a key={name} href={configured ? url : '#/contact'}
            target={configured ? '_blank' : undefined}
            rel={configured ? 'noopener noreferrer' : undefined}
            aria-label={configured ? name : `${name} — contact TIYARA`}
            title={configured ? name : `${name} link not configured — Contact us`}
            style={{ '--social-color': color }}>
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              {path ? <path d={path} fill="currentColor" stroke="none" /> : name === 'Instagram' ? <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></> : name === 'WhatsApp' ? <><path d="M20.5 11.8a8.5 8.5 0 0 1-12.7 7.4L3 20.5l1.3-4.7A8.5 8.5 0 1 1 20.5 11.8Z"/><path d="M8 7.5c-2 2 2 8 6 8.5 1 .1 2-1 2-2l-3-1.5-1 1c-1.5-.7-2.5-1.8-3-3l1-1-1-2z" fill="currentColor" stroke="none"/></> : <><rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor" stroke="none"/><path d="m10 9 5 3-5 3z" fill="white" stroke="none"/></>}
            </svg>
          </a>
        );
      })}
    </nav>
  );
}

function AnimatedLetters({ text, delay = 0, reduce }) {
  return <span className="letter-line" aria-hidden="true">{Array.from(text).map((letter, i) => <span key={i} className={`hero-letter ${reduce ? 'no-animation' : ''}`} style={{ '--letter-delay': `${delay + i * .075}s` }}>{letter === ' ' ? '\u00a0' : letter}</span>)}</span>;
}
const brands = [['Toyota', 'toyota'], ['Honda', 'honda'], ['Nissan', 'nissan'], ['BMW', 'bmw'], ['Mercedes-Benz', 'mercedes'], ['Audi', 'audi'], ['Land Rover', 'land-rover'], ['Suzuki', 'suzuki'], ['Hyundai', 'hyundai'], ['Lexus', 'lexus']];
function VehicleFinder({ type, setType, query, setQuery, fuel, setFuel, max, setMax, setSavedOnly, types, cars, go }) {
  const slider = useRef(null), track = useRef(null), offset = useRef(0);
  const reduce = useReducedMotion();
  const [copies, setCopies] = useState(3);
  useEffect(() => {
    const el = slider.current, group = track.current?.firstElementChild;
    if (!el || !group) return;
    const measure = () => setCopies(Math.max(2, Math.ceil(el.clientWidth / (group.offsetWidth || 1)) + 2));
    const observer = new ResizeObserver(measure); observer.observe(el); observer.observe(group); measure();
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const node = track.current;
    if (!node) return;
    if (reduce) { node.style.transform = 'none'; return; }
    let frame, last;
    const tick = t => {
      const width = node.firstElementChild?.offsetWidth || 1;
      offset.current = ((offset.current + (last === undefined ? 0 : Math.min(t - last, 50) * .045)) % width + width) % width;
      node.style.transform = `translate3d(${-offset.current}px,0,0)`;
      last = t; frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick); return () => cancelAnimationFrame(frame);
  }, [reduce]);
  const move = d => { if (reduce) slider.current?.scrollBy({ left: d * 300 }); else offset.current += d * 248; };
  const selectBrand = name => { setQuery(name); setType('All Vehicles'); setFuel('Any'); setMax(Number.MAX_SAFE_INTEGER); setSavedOnly?.(false); go('/vehicles'); };
  const fuels = ['Any', ...new Set(cars.map(c => c.fuel).filter(f => f && f !== 'Any'))];
  return <section className="home-finder">
    <div className="home-brand-panel"><button type="button" className="home-brand-arrow" aria-label="Previous brands" onClick={() => move(-1)}><ChevronLeft /></button><div className="home-brand-title">Explore<strong>Popular Brands</strong></div><div className="home-brand-window" ref={slider}><div className="home-brand-track" ref={track}>{Array.from({ length: copies }, (_, copy) => <div className="home-brand-group" key={copy}>{brands.map(([name, img]) => <button type="button" className="home-brand-item" key={name} tabIndex={copy === 0 ? 0 : -1} aria-hidden={copy !== 0 ? true : undefined} aria-label={`Explore ${name}`} onClick={() => selectBrand(name)}><img src={asset(`assets/images/brands/${img}.png`)} alt={name} /></button>)}</div>)}</div></div><button type="button" className="home-brand-arrow" aria-label="Next brands" onClick={() => move(1)}><ChevronRight /></button></div>
    <div className="home-search-panel"><div className="home-search-bg" /><div className="home-search-heading"><h2>Find Your <em>Vehicle</em></h2><p>Search from our latest collection of imported vehicles.</p></div><form className="home-search-form" onSubmit={e => { e.preventDefault(); setSavedOnly?.(false); go('/vehicles') }}>
      <label><span>Select Brand</span><select value={query} onChange={e => setQuery(e.target.value)}><option value="">All Brands</option>{query && !brands.some(b => b[0] === query) && <option>{query}</option>}{brands.map(([name]) => <option key={name}>{name}</option>)}</select></label>
      <label><span>Vehicle Type</span><select value={type} onChange={e => setType(e.target.value)}>{types.map(t => <option key={t} value={t}>{t === 'All Vehicles' ? 'All Types' : t}</option>)}</select></label>
      <label><span>Fuel Type</span><select value={fuel} onChange={e => setFuel(e.target.value)}>{fuels.map(f => <option key={f} value={f}>{f === 'Any' ? 'All Fuel' : f}</option>)}</select></label>
      <label><span>Price Range</span><select value={max} onChange={e => setMax(Number(e.target.value))}><option value={100000000}>Up to LKR 100M</option><option value={Number.MAX_SAFE_INTEGER}>Any Price</option>{[5, 10, 20, 50].map(n => <option key={n} value={n * 1000000}>Below LKR {n}M</option>)}</select></label>
      <button className="home-search-btn" type="submit"><Search size={19} /> Search Vehicles</button></form></div></section>;
}
function FeaturedCarousel({ children, reduce }) {
  const host = useRef(null), drag = useRef(null), suppress = useRef(false);
  const track = () => host.current?.querySelector('.cars');
  const move = direction => {
    const el = track(); if (!el) return;
    const card = el.querySelector('.vehicle');
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = (card?.getBoundingClientRect().width || el.clientWidth) + gap;
    el.scrollBy({ left: direction * step, behavior: reduce ? 'instant' : 'smooth' });
  };
  const down = e => {
    suppress.current = false;
    const el = track();
    if (!el || e.pointerType !== 'mouse' || e.button !== 0 || !el.contains(e.target) || e.target.closest('button,input,label')) return;
    suppress.current = false;
    drag.current = { id:e.pointerId, x:e.clientX, left:el.scrollLeft, active:false };
  };
  const movePointer = e => {
    const d = drag.current, el = track(); if (!d || !el || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    if (!d.active && Math.abs(dx) < 6) return;
    if (!d.active) { d.active = true; el.setPointerCapture(e.pointerId); el.classList.add('is-dragging'); }
    suppress.current = true; el.scrollLeft = d.left - dx; e.preventDefault();
  };
  const end = () => {
    const el = track(), d = drag.current; drag.current = null;
    if (!el || !d) return;
    el.classList.remove('is-dragging');
    if (el.hasPointerCapture(d.id)) el.releasePointerCapture(d.id);
    if (d.active) {
      const cards = [...el.querySelectorAll('.vehicle')];
      const first = cards[0]?.offsetLeft || 0;
      const nearest = cards.reduce((best,c) => Math.abs(c.offsetLeft-first-el.scrollLeft)<Math.abs(best-el.scrollLeft)?c.offsetLeft-first:best, 0);
      el.scrollTo({left:nearest,behavior:reduce?'instant':'smooth'});
    }
  };
  return <div className="featured-collection" ref={host} onPointerDown={down} onPointerMove={movePointer} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end} onPointerLeave={()=>{if(!drag.current?.active) end();}} onDragStart={e=>e.preventDefault()} onClickCapture={e=>{if(suppress.current){e.preventDefault();e.stopPropagation();suppress.current=false;}}}>
    {children}
    <div className="featured-controls"><button type="button" aria-label="Previous vehicle" onClick={()=>move(-1)}><ChevronLeft/></button><span>Drag or swipe to explore</span><button type="button" aria-label="Next vehicle" onClick={()=>move(1)}><ChevronRight/></button></div>
  </div>;
}

export default function HomePage({ type, setType, query, setQuery, fuel, setFuel, max, setMax, setSavedOnly, go, cards, types, cars, Finance }) {
  const reduce = useReducedMotion();
  const reveal = (delay = 0) => ({ initial: reduce ? false : { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: .65, delay: reduce ? 0 : delay } });
  return <main className="home-page"><section className="hero showroom-hero" style={{'--showroom-image': `url("${asset("assets/images/hero-showroom.png")}")`}}><div className="wrap hero-grid">
    <motion.div className="hero-copy" {...reveal()}><span className="eyebrow">Premium automotive experience</span><h1 className="animated-hero-title" aria-label="Find Your Perfect Car"><AnimatedLetters text="Find Your" delay={.1} reduce={reduce} /><em><AnimatedLetters text="Perfect Car" delay={.65} reduce={reduce} /></em></h1><div className="actions"><a className="primary" href="#/vehicles"><Car size={18} /> Browse Vehicles <ArrowRight size={16} /></a><a className="outline" href="#/contact"><Phone size={16} /> Get in Touch</a></div></motion.div>
    <img className="showroom-center-logo" src={asset("assets/images/logo.jpg")} alt="TIYARA Motors" /><Car3D /><aside aria-label="Showroom services">{[[ShieldCheck, 'Vehicle enquiries'], [Wallet, 'Finance options'], [KeyRound, 'Trade-in support'], [Wrench, 'After-sales enquiries']].map(([Icon, label], i) => <motion.div key={label} {...reveal(.15 + i * .08)}><Icon />{label}</motion.div>)}</aside></div>
    <section className="home-counts" aria-label="Showroom overview">{[[Car,cars.length,'Vehicles in demo catalog'],[ShieldCheck,null,'Trusted deals'],[Headphones,null,'Customer enquiries'],[MapPin,2,'Showroom locations']].map(([Icon,n,label])=><div key={label}><Icon/><div>{n===null?<strong>{label==='Trusted deals'?'Quality':'Support'}</strong>:<Count value={n}/>}<small>{label}</small></div></div>)}</section></section>
    <VehicleFinder {...{ type, setType, query, setQuery, fuel, setFuel, max, setMax, setSavedOnly, types, cars, go }} />
    <section className="home-benefits"><div className="wrap">{[[ShieldCheck, 'Quality focused'], [KeyRound, 'Trade-in enquiries'], [Wallet, 'Finance guidance'], [MapPin, 'Sri Lanka']].map(([Icon, label]) => <div key={label}><Icon /><b>{label}</b></div>)}</div></section>

    <motion.section
      className="wrap section home-featured"
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7 }}
    >
      <div className="featured-heading">

        <div>
          <span className="featured-eyebrow">
            <span />
            THE PREMIUM COLLECTION
          </span>

          <h2>
            Featured <em>Vehicles</em>
          </h2>

          <p>
            Discover exceptional vehicles.
            Find the one that drives your passion.
          </p>
        </div>

        <a
          className="featured-view-all"
          href="#/vehicles"
        >
          Explore All Vehicles
          <ArrowRight size={18} />
        </a>

      </div>

      <FeaturedCarousel reduce={reduce}>
        {cards(cars.slice(0, 3))}
      </FeaturedCarousel>

    </motion.section>
    <section className="wrap section split"><img className="rounded" src={asset("assets/images/showroom.webp")} alt="Illustrative showroom" /><div><span className="eyebrow">The Tiyara experience</span><h2>Your next journey <em>starts here.</em></h2><p>Explore vehicle options, trade-in enquiries and ownership support in one place.</p>

      <a className="primary" href="#/about">About our company</a></div></section>
    <Journey/>
    {/* NEWS & UPDATES SECTION */}

    <section className="home-news-section">
      <div className="wrap">

        <motion.div
          className="home-news-heading"
          initial={reduce ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <span className="home-news-eyebrow">
            <span />
            THE TIYARA JOURNAL
            <span />
          </span>

          <h2>
            News & <em>Updates</em>
          </h2>

          <p>
            Stay informed with the latest automotive news,
            vehicle arrivals and insights from TIYARA Motors.
          </p>
        </motion.div>

        <div className="home-news-grid">
          {latestNews.slice(0, 2).map(article => (
            <article className="home-editorial-card" key={article.id}>
              <div className="home-editorial-copy"><small>{article.category}</small><h3>{article.title}</h3><p>{article.description}</p><a href={`#/news/${article.id}`}>Learn More <ArrowRight size={17}/></a></div>
              <a className="home-editorial-photo" href={`#/news/${article.id}`} aria-label={article.title}><img src={asset(article.image)} alt={article.title} loading="lazy" /></a>
            </article>
          ))}
        </div>

        <div className="home-news-action">
          <a href="#/news" className="home-news-button">
            Explore All News
            <ArrowRight size={19} />
          </a>
        </div>

      </div>
    </section>
    <HomeSocialRail />
  </main>;
}
