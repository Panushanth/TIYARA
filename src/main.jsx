import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, Heart } from 'lucide-react';

// Layout Components
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import EngineLoader from './components/EngineLoader/EngineLoader';

// Pages
import {
  HomePage,
  VehiclesPage,
  ServicesPage,
  AboutPage,
  ContactPage
} from './pages';

// Components
import Finance from './components/Finance';
import Contact from './components/Contact';
import NewsPage from './pages/News';
import NewsDetailsPage from './pages/NewsDetails';
import VehicleDetails from './pages/VehicleDetails';
import AdminDashboard from './admin';

// Data
import {
  cars,
  types,
  money,
  services,
  icons,
  descriptions
} from './data/catalog';

// Hooks
import { useStoredState } from './hooks/useStoredState';

// Global Styles
import './index.css';

function App() {

  // ==========================================
  // APPLICATION STATES
  // ==========================================

  const [route, setRoute] = useState(
    window.location.hash.slice(1) || '/'
  );

  const [type, setType] = useState('All Vehicles');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('new');
  const [fuel, setFuel] = useState('Any');
  const [max, setMax] = useState(100000000);
  const [list, setList] = useState(false);

  const [fav, setFav] = useStoredState(
    'tiyara-favourites',
    []
  );


  const [savedOnly, setSavedOnly] = useState(false);

  const [subject, setSubject] = useState(
    'General enquiry'
  );

  // ==========================================
  // HASH ROUTING
  // ==========================================

  useEffect(() => {
    const handleRouteChange = () => {
      setRoute(
        window.location.hash.slice(1) || '/'
      );

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'auto'
      });
    };

    window.addEventListener(
      'hashchange',
      handleRouteChange
    );

    return () => {
      window.removeEventListener(
        'hashchange',
        handleRouteChange
      );
    };
  }, []);

  // ==========================================
  // PAGE TITLE / SEO
  // ==========================================
  useEffect(() => {
    if (route.startsWith('/news/')) return;

    const titles = {
      '/': 'Vehicle Showroom',
      '/vehicles': 'Explore Vehicles',
      '/services': 'Automotive Services',
      '/about': 'About Us',
      '/news': 'News & Updates',
      '/contact': 'Contact Us',
      '/quote': 'Request a Quote',
      '/finance': 'Finance Calculator',

    };

    const selectedCar = cars.find(
      car => String(car.id) === route.split('/')[2]
    );

    const title = titles[route] || (
      route.startsWith('/vehicle/') && selectedCar
        ? selectedCar.name
        : 'Page Not Found'
    );

    document.title = `${title} | TIYARA Motors Sri Lanka`;
  }, [route]);

  // ==========================================
  // NAVIGATION FUNCTIONS
  // ==========================================

  const go = (path) => {
    window.location.hash = path;
  };

  const quote = (value) => {
    setSubject(value);
    go('/quote');
  };

  // ==========================================
  // VEHICLE FILTERING
  // ==========================================

  const filtered = cars
    .filter(car => {

      const matchesSaved =
        !savedOnly || fav.includes(car.id);

      const matchesType =
        type === 'All Vehicles' ||
        car.type === type || (type === 'Cars' && ['Sedan','Hatchback'].includes(car.type)) || (type === 'Electric' && car.fuel === 'Electric') || (['New','Pre-Owned'].includes(type) && car.condition === type);

      const matchesQuery =
        car.name
          .toLowerCase()
          .includes(query.trim().toLowerCase());

      const matchesFuel =
        fuel === 'Any' ||
        car.fuel === fuel;

      const matchesPrice =
        car.price <= max;

      return (
        matchesSaved &&
        matchesType &&
        matchesQuery &&
        matchesFuel &&
        matchesPrice
      );

    })
    .sort((a, b) => {

      if (sort === 'low') {
        return a.price - b.price;
      }

      if (sort === 'high') {
        return b.price - a.price;
      }

      return b.year - a.year;
    });

  // ==========================================
  // FAVOURITE VEHICLES
  // ==========================================

  const toggleFavourite = (id) => {
    setFav(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );
  };

  // ==========================================
  // VEHICLE COMPARISON
  // ==========================================



  // ==========================================
  // VEHICLE CARDS
  // ==========================================

  function cards(items) {
    return (
      <div className={`cars ${list ? 'list' : ''}`}>

        {items.map(car => (

          <article
            className="vehicle"
            key={car.id}
          >

            <div className="photo">

              <img
                src={car.img}
                alt={car.name}
                loading="lazy"
              />

              <button
                type="button"
                className="heart"
                aria-label={
                  fav.includes(car.id)
                    ? 'Remove saved vehicle'
                    : 'Save vehicle'
                }
                aria-pressed={fav.includes(car.id)}
                onClick={() =>
                  toggleFavourite(car.id)
                }
              >
                <Heart
                  fill={
                    fav.includes(car.id)
                      ? '#ef202e'
                      : 'none'
                  }
                  color={
                    fav.includes(car.id)
                      ? '#ef202e'
                      : 'currentColor'
                  }
                />
              </button>

              <span className="tag">
                Illustrative listing
              </span>

            </div>

            <div className="vehicle-copy">

              

              <h3>{car.name}</h3>

              <p>
                {car.type} · {car.year} · {car.fuel}
              </p>

              <div className="between">

                <strong>
                  {money(car.price)}
                </strong>

                <a
                  className="outline small"
                  href={`#/vehicle/${car.id}`}
                >
                  View Details
                  <ArrowRight size={15} />
                </a>

              </div>

            </div>

          </article>

        ))}

      </div>
    );
  }

  // ==========================================
  // INNER PAGE BANNER
  // ==========================================

  function banner(
    keyword,
    title,
    subtitle,
    img = '/TIYARA/assets/images/showroom.webp'
  ) {

    return (

      <section
        className="banner"
        style={{
          backgroundImage: `
            linear-gradient(
              90deg,
              #08090b 10%,
              #08090be8 34%,
              transparent
            ),
            url("${img}")
          `
        }}
      >

        <div className="wrap">

          <span className="eyebrow">
            {keyword}
          </span>

          <h1>{title}</h1>

          <p>{subtitle}</p>

        </div>

      </section>

    );
  }

  // ==========================================
  // SHARED PAGE PROPERTIES
  // ==========================================

  const pageProps = {
    fav,
    setFav,
    toggleFavourite,

    savedOnly,
    setSavedOnly,


    type,
    setType,
    query,
    setQuery,
    sort,
    setSort,
    fuel,
    setFuel,
    max,
    setMax,
    list,
    setList,
    subject,
    go,
    quote,
    filtered,
    cards,
    banner,
    types,
    cars,
    money,
    services,
    icons,
    descriptions,
    Finance,
    Contact,
    route
  };

  // Find vehicle using its actual ID

  const car = cars.find(
    item =>
      String(item.id) === route.split('/')[2]
  );

  // ==========================================
  // PAGE ROUTING
  // ==========================================

  function renderPage() {

    // HOME PAGE

    if (route === '/') {
      return <HomePage {...pageProps} />;
    }

    // VEHICLES PAGE

    if (route === '/vehicles') {
      return <VehiclesPage {...pageProps} />;
    }

    // VEHICLE DETAILS PAGE

    if (route.startsWith('/vehicle/') && car) {
      return (
        <VehicleDetails
          key={car.id}
          car={car}
          money={money}
          quote={quote}
          cars={cars}
        />
      );
    }

    // SERVICES PAGE

    if (route === '/services') {
      return <ServicesPage {...pageProps} />;
    }

    // ABOUT PAGE

    if (route === '/about') {
      return <AboutPage {...pageProps} />;
    }
    if (route === '/news') {
      return <NewsPage {...pageProps} />;
    }
    if (route.startsWith('/news/')) {
      return <NewsDetailsPage
        key={route}
        {...pageProps}
      />;
    }   
         
    // CONTACT / QUOTE PAGE

    if (
      route === '/contact' ||
      route === '/quote'
    ) {
      return <ContactPage {...pageProps} />;
    }

    // FINANCE CALCULATOR PAGE

    if (route === '/finance') {

      return (

        <section className="wrap section">

          <h1>
            Finance <em>Calculator</em>
          </h1>

          <Finance />

        </section>

      );
    }

    // 404 PAGE

    return (

      <section
        className="wrap section center"
        style={{ minHeight: '55vh' }}
      >

        <span className="eyebrow">
          Page Not Found
        </span>

        <h1>
          4<em>0</em>4
        </h1>

        <p>
          The page you are looking for
          is unavailable.
        </p>

        <a className="primary" href="#/">
          Back to Home
          <ArrowRight size={17} />
        </a>

      </section>

    );
  }

  // ==========================================
  // MAIN APPLICATION LAYOUT
  // ==========================================

  return (

    <>

      {/* Shared Header - All Pages */}

      <Header route={route} onVehicleFilter={value=>{setType(value);setQuery('');setFuel('Any');setSavedOnly(false);setMax(100000000);go('/vehicles');}} />

      {/* Current Page */}

      {renderPage()}

      {/* Shared Footer - All Pages */}

      <Footer />

    </>

  );
}

// ==========================================
// APPLICATION ENTRY POINT
// ==========================================

function Root() {
  const [showLoader, setShowLoader] = useState(true);
  const [locationKey, setLocationKey] = useState(() => window.location.pathname + window.location.hash);

  useEffect(() => {
    const update = () => setLocationKey(window.location.pathname + window.location.hash);
    window.addEventListener('hashchange', update);
    window.addEventListener('popstate', update);
    return () => {
      window.removeEventListener('hashchange', update);
      window.removeEventListener('popstate', update);
    };
  }, []);

  const pathname = locationKey.split('#')[0].replace(/\/+$/, '');
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const hash = locationKey.split('#')[1]?.replace(/\/+$/, '');
  const isAdmin = pathname === '/admin' || pathname === `${base}/admin` || hash === '/admin';

  useEffect(() => {
    if (isAdmin) document.title = 'Admin Dashboard | TIYARA Motors';
  }, [isAdmin]);

  if (isAdmin) return <AdminDashboard />;

  return showLoader ? (
    <EngineLoader onComplete={() => setShowLoader(false)} />
  ) : <App />;
}

createRoot(document.getElementById('root')).render(<Root />);
