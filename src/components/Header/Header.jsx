import React, { useState, useEffect } from 'react';

import {
  ArrowRight,
  Search,
  Menu,
  X,
  Sun,
  Moon,
  ChevronRight, ChevronDown, Car, Truck, Zap, LayoutGrid, ShieldCheck
} from 'lucide-react';

import {
  motion,
  AnimatePresence,
  useReducedMotion
} from 'framer-motion';

import './Header.css';

// ==========================================
// NAVIGATION LINKS
// ==========================================

const navigation = [
  { path: '/', label: 'Home' },
  { path: '/vehicles', label: 'Vehicles' },
  { path: '/services', label: 'Services' },
  { path: '/about', label: 'About Us' },
  { path: '/news', label: 'News' },
  { path: '/contact', label: 'Contact' }
];

export default function Header({ route = '/', onVehicleFilter }) {

  const [mega,setMega]=useState(false);
  const [lang,setLang]=useState(()=>localStorage.getItem('tiyara-language')||'en');
  useEffect(()=>{document.documentElement.lang=lang;localStorage.setItem('tiyara-language',lang);window.dispatchEvent(new Event('tiyara-language'));},[lang]);
  const labels={'Home':'முகப்பு','Vehicles':'வாகனங்கள்','Services':'சேவைகள்','About Us':'எங்களைப் பற்றி','News':'செய்திகள்','Contact':'தொடர்பு'};
  const tr=t=>lang==='ta'?(labels[t]||t):t;
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const reduceMotion = useReducedMotion();

  // ==========================================
  // DAY / NIGHT THEME
  // ==========================================

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('tiyara-theme') === 'light'
        ? 'light'
        : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {

    document.documentElement.setAttribute(
      'data-theme',
      theme
    );

    try {
      localStorage.setItem('tiyara-theme', theme);
    } catch {}

  }, [theme]);

  const toggleTheme = () => {
    setTheme(previous =>
      previous === 'dark' ? 'light' : 'dark'
    );
  };

  // ==========================================
  // SCROLL ANIMATION
  // ==========================================

  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 35);
    };

    handleScroll();

    window.addEventListener(
      'scroll',
      handleScroll,
      { passive: true }
    );

    return () => {
      window.removeEventListener(
        'scroll',
        handleScroll
      );
    };

  }, []);

  // ==========================================
  // CLOSE MOBILE MENU ON ROUTE CHANGE
  // ==========================================

  useEffect(() => {
    setMenu(false); setMega(false);
  }, [route]);

  // ==========================================
  // ESCAPE KEY SUPPORT
  // ==========================================

  useEffect(() => {

    const handleKey = event => {
      if (event.key === 'Escape') { setMega(false);
        setMenu(false);
      }
    };

    window.addEventListener(
      'keydown',
      handleKey
    );

    return () => {
      window.removeEventListener(
        'keydown',
        handleKey
      );
    };

  }, []);

  // ==========================================
  // ACTIVE NAVIGATION
  // ==========================================

  const isActive = path => {

    // Vehicle listing and details

    if (path === '/vehicles') {
      return (
        route === '/vehicles' ||
        route.startsWith('/vehicle/')
      );
    }

    // News listing and article details

    if (path === '/news') {
      return (
        route === '/news' ||
        route.startsWith('/news/')
      );
    }

    return route === path;
  };

  // ==========================================
  // HEADER UI
  // ==========================================

  return (

    <motion.header
      className={`tiyara-header ${
        scrolled ? 'is-scrolled' : ''
      }`}
      initial={
        reduceMotion
          ? false
          : { y: -90, opacity: 0 }
      }
      animate={{
        y: 0,
        opacity: 1
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.65
      }}
    >

      <div className="tiyara-nav-container">

        {/* ==================================
            COMPANY LOGO
        ================================== */}

        <motion.a
          href="#/"
          className="tiyara-brand"
          onClick={() => setMenu(false)}
          whileHover={
            reduceMotion ? {} : { scale: 1.025 }
          }
        >

          <div className="tiyara-logo-wrap">

            <img
              src="/TIYARA/assets/images/logo.jpg"
              alt="TIYARA Motors"
            />

          </div>

          <div className="tiyara-brand-text">

            <strong>TIYARA MOTORS</strong>

            <div className="tiyara-brand-subtitle">
              <span />
              <small>(PVT) LTD</small>
              <span />
            </div>

          </div>

        </motion.a>

        {/* ==================================
            DESKTOP NAVIGATION
        ================================== */}

        <nav
          className="tiyara-desktop-nav"
          aria-label="Main navigation"
        >

          {navigation.map((item, index) => item.path==='/vehicles' ? (<div key={item.path} className="tiyara-mega-wrap" onMouseLeave={()=>setMega(false)}><button className={`tiyara-nav-link mega-trigger ${isActive(item.path)?'active':''}`} aria-expanded={mega} onClick={()=>setMega(v=>!v)} onMouseEnter={()=>setMega(true)}>{tr(item.label)}<ChevronDown size={15}/></button>{mega&&<div className="tiyara-mega"><div><h4>{lang==='ta'?'வாகன வகை':'Vehicle Type'}</h4>{[['Cars','Cars',Car,3],['SUVs & Jeeps','SUV',Car,0],['Vans','Van',Truck,null],['Electric Vehicles','Electric',Zap,null],['Bikes','Bike',Car,null]].map(([label,value,Icon,id])=><button key={value} onClick={()=>{onVehicleFilter(value);setMega(false)}}>{label}</button>)}</div><div><h4>{lang==='ta'?'வாகன நிலை':'Vehicle Status'}</h4>{[['All Vehicles','All Vehicles'],['New Vehicles','New'],['Pre-Owned','Pre-Owned']].map(([label,value])=><button key={value} onClick={()=>{onVehicleFilter(value);setMega(false)}}>{label}</button>)}</div></div>}</div>) : (

            <motion.a
              key={item.path}
              href={`#${item.path}`}
              className={`tiyara-nav-link ${
                isActive(item.path) ? 'active' : ''
              }`}
              aria-current={
                isActive(item.path)
                  ? 'page'
                  : undefined
              }
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: -12 }
              }
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.35,
                delay: reduceMotion ? 0 : index * 0.08
              }}
            >

              {tr(item.label)}

              {isActive(item.path) && (

                <motion.span
                  layoutId="tiyara-active-line"
                  className="tiyara-active-line"
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : {
                          type: 'spring',
                          stiffness: 350,
                          damping: 30
                        }
                  }
                />

              )}

            </motion.a>

          ))}

        </nav>

        {/* ==================================
            RIGHT SIDE ACTIONS
        ================================== */}

        <div className="tiyara-nav-actions"><select className="tiyara-language" aria-label="Language" value={lang} onChange={e=>setLang(e.target.value)}><option value="en">English</option><option value="ta">தமிழ்</option></select>

          {/* Search Button */}

          <motion.a
            href="#/vehicles"
            className="tiyara-icon-button tiyara-search"
            aria-label="Search vehicles"
            onClick={() => setMenu(false)}
            whileHover={
              reduceMotion ? {} : { scale: 1.08 }
            }
            whileTap={
              reduceMotion ? {} : { scale: 0.94 }
            }
          >
            <Search size={21} />
          </motion.a>

          {/* ==================================
              DAY / NIGHT TOGGLE
          ================================== */}

          <button
            type="button"
            className="tiyara-theme-toggle"
            onClick={toggleTheme}
            role="switch"
            aria-checked={theme === 'light'}
            aria-label="Day mode"
            title={
              theme === 'dark'
                ? 'Switch to day mode'
                : 'Switch to night mode'
            }
          >

            <Sun
              size={15}
              className="theme-sun"
            />

            <Moon
              size={15}
              className="theme-moon"
            />

            <motion.span
              className="tiyara-theme-thumb"
              animate={{
                x: theme === 'light' ? 0 : 28
              }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      type: 'spring',
                      stiffness: 400,
                      damping: 28
                    }
              }
            >

              {theme === 'light' ? (
                <Sun size={15} />
              ) : (
                <Moon size={15} />
              )}

            </motion.span>

          </button>

          {/* ==================================
              GET A QUOTE BUTTON
          ================================== */}

          <motion.a
            href="#/quote"
            className="tiyara-quote-button"
            onClick={() => setMenu(false)}
            whileHover={
              reduceMotion ? {} : { y: -2 }
            }
            whileTap={
              reduceMotion ? {} : { scale: 0.97 }
            }
          >

            <span>Get a Quote</span>

            <ArrowRight size={18} />

          </motion.a>

          {/* ==================================
              MOBILE MENU BUTTON
          ================================== */}

          <button
            type="button"
            className="tiyara-menu-toggle"
            onClick={() => setMenu(value => !value)}
            aria-label={
              menu ? 'Close menu' : 'Open menu'
            }
            aria-expanded={menu}
            aria-controls="tiyara-mobile-menu"
          >

            <AnimatePresence
              mode="wait"
              initial={false}
            >

              <motion.span
                key={menu ? 'close' : 'menu'}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, rotate: -45 }
                }
                animate={{
                  opacity: 1,
                  rotate: 0
                }}
                exit={{
                  opacity: 0,
                  rotate: reduceMotion ? 0 : 45
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.18
                }}
              >

                {menu ? (
                  <X size={26} />
                ) : (
                  <Menu size={26} />
                )}

              </motion.span>

            </AnimatePresence>

          </button>

        </div>

      </div>

      {/* ======================================
          MOBILE NAVIGATION PANEL
      ====================================== */}

      <AnimatePresence>

        {menu && (

          <motion.div
            id="tiyara-mobile-menu"
            className="tiyara-mobile-panel"
            initial={
              reduceMotion
                ? false
                : { opacity: 0, height: 0 }
            }
            animate={{
              opacity: 1,
              height: 'auto'
            }}
            exit={{
              opacity: 0,
              height: 0
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.3
            }}
          >

            <nav
              className="tiyara-mobile-inner"
              aria-label="Mobile navigation"
            >

              {navigation.map((item, index) => (

                <motion.a
                  key={item.path}
                  href={`#${item.path}`}
                  onClick={() => setMenu(false)}
                  className={
                    isActive(item.path)
                      ? 'active'
                      : ''
                  }
                  aria-current={
                    isActive(item.path)
                      ? 'page'
                      : undefined
                  }
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, x: -15 }
                  }
                  animate={{
                    opacity: 1,
                    x: 0
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.25,
                    delay: reduceMotion ? 0 : index * 0.05
                  }}
                >

                  {tr(item.label)}

                  <ChevronRight size={18} />

                </motion.a>

              ))}

              <a
                href="#/quote"
                className="tiyara-quote-button"
                onClick={() => setMenu(false)}
              >

                {lang==='ta'?'விலை கோரிக்கை':'Get a Quote'}

                <ArrowRight size={18} />

              </a>

            </nav>

          </motion.div>

        )}

      </AnimatePresence>

      {/* Animated Header Bottom Light */}

      <div
        className="tiyara-header-light"
        aria-hidden="true"
      />

    </motion.header>

  );
}