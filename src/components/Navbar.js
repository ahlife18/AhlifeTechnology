import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const [networkStatus, setNetworkStatus] = useState('checking');
  const [weather, setWeather] = useState('Loading local weather…');

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };
    window.addEventListener('resize', closeOnResize);
    return () => window.removeEventListener('resize', closeOnResize);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const connection = navigator.connection;
    const controller = new AbortController();
    let active = true;

    const updateFromConnection = () => {
      if (!connection) return false;

      const { downlink, effectiveType } = connection;
      if (typeof downlink === 'number' && downlink > 0) {
        setNetworkStatus(downlink < 1.5 || /2g/.test(effectiveType || '') ? 'slow' : 'fast');
        return true;
      }

      if (effectiveType) {
        setNetworkStatus(/slow-2g|2g/.test(effectiveType) ? 'slow' : 'fast');
        return true;
      }

      return false;
    };

    const checkConnection = async () => {
      if (!navigator.onLine) {
        setNetworkStatus('offline');
        return;
      }

      if (updateFromConnection()) return;

      const startedAt = performance.now();
      try {
        const response = await fetch(`/ahlife-logo.png?connection-check=${Date.now()}`, {
          cache: 'no-store',
          signal: controller.signal
        });
        if (!response.ok) throw new Error('Connection check request failed');

        const image = await response.blob();
        const elapsed = performance.now() - startedAt;
        const megabitsPerSecond = (image.size * 8) / (elapsed * 1000);
        if (active) setNetworkStatus(elapsed > 1200 || megabitsPerSecond < 0.5 ? 'slow' : 'fast');
      } catch (error) {
        if (active && error.name !== 'AbortError') {
          setNetworkStatus(navigator.onLine ? 'unavailable' : 'offline');
        }
      }
    };

    const handleNetworkChange = () => {
      if (!navigator.onLine) {
        setNetworkStatus('offline');
      } else if (!updateFromConnection()) {
        checkConnection();
      }
    };

    checkConnection();
    window.addEventListener('online', handleNetworkChange);
    window.addEventListener('offline', handleNetworkChange);
    if (connection) connection.addEventListener('change', handleNetworkChange);

    return () => {
      active = false;
      controller.abort();
      window.removeEventListener('online', handleNetworkChange);
      window.removeEventListener('offline', handleNetworkChange);
      if (connection) connection.removeEventListener('change', handleNetworkChange);
    };
  }, []);

  useEffect(() => {
    let active = true;
    let weatherTimer;
    const showWeather = (position) => {
      const { latitude, longitude } = position.coords;
      const params = new URLSearchParams({
        latitude: latitude.toString(),
        longitude: longitude.toString(),
        current: 'temperature_2m,weather_code',
        timezone: 'auto'
      });

      fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`)
        .then((response) => {
          if (!response.ok) throw new Error('Weather request failed');
          return response.json();
        })
        .then((data) => {
          if (!active) return;
          if (!data.current
            || !Number.isFinite(data.current.temperature_2m)
            || !Number.isFinite(data.current.weather_code)) {
            setWeather('Weather unavailable');
            return;
          }
          setWeather(`${Math.round(data.current.temperature_2m)}°C · ${describeWeather(data.current.weather_code)}`);
        })
        .catch(() => {
          if (active) setWeather('Weather unavailable');
        });
    };
    const handlePosition = (position) => {
      showWeather(position);
      weatherTimer = window.setInterval(() => showWeather(position), 15 * 60 * 1000);
    };

    if (!navigator.geolocation) {
      setWeather('Weather unavailable (location not supported)');
    } else {
      navigator.geolocation.getCurrentPosition(
        handlePosition,
        (error) => {
          if (!active) return;
          setWeather(error.code === error.PERMISSION_DENIED
            ? 'Weather unavailable (location permission needed)'
            : 'Weather unavailable');
        },
        { maximumAge: 600000, timeout: 10000 }
      );
    }

    return () => {
      active = false;
      window.clearInterval(weatherTimer);
    };
  }, []);

  const links = [
    ['/', 'Home'],
    ['/about', 'About'],
    ['/services', 'Services'],
    ['/case-studies', 'Case Studies'],
    ['/contact', 'Contact']
  ];

  return (
    <div className="site-header">
      <div className="site-status-bar">
        <div className="site-status-inner">
          <span className={`network-indicator network-${networkStatus}`} aria-live="polite">
            {networkStatus === 'checking' ? 'Checking connection…' : `Network: ${networkStatus}`}
          </span>
          <time dateTime={now.toISOString()}>
            {now.toLocaleString(undefined, {
              weekday: 'short',
              year: 'numeric',
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit'
            })}
          </time>
          <span title="Your location is used to request current weather from Open-Meteo" aria-live="polite">{weather}</span>
        </div>
      </div>
      <motion.nav className="site-nav" style={styles.nav} initial={{ y: -18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.35 }}>
        <Link to="/" style={styles.logoLink}>
          <img src="/ahlife-logo.png" alt="AHLIFE TECHNOLOGIES LTD" style={styles.logoImage} />
          <span style={styles.logoText}>AHLIFE <b>TECHNOLOGIES LTD</b></span>
        </Link>
        <motion.button
          className="nav-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          style={styles.toggle}
          whileTap={{ scale: 0.9 }}
        >
          <span style={styles.toggleLine(menuOpen, 1)} />
          <span style={styles.toggleLine(menuOpen, 2)} />
          <span style={styles.toggleLine(menuOpen, 3)} />
        </motion.button>
        <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`} style={{ ...styles.links, ...(menuOpen ? styles.linksOpen : {}) }}>
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setMenuOpen(false)}
              style={({ isActive }) => ({ ...styles.link, ...(isActive ? styles.activeLink : {}) })}
            >
              {label}
            </NavLink>
          ))}
          <Link to="/start-project" onClick={() => setMenuOpen(false)} style={styles.navCta}>
            Start a project
          </Link>
        </div>
      </motion.nav>
    </div>
  );
}

function describeWeather(code) {
  if (code === 0) return 'Clear';
  if (code === 1 || code === 2) return 'Partly cloudy';
  if (code === 3) return 'Cloudy';
  if (code === 45 || code === 48) return 'Fog';
  if ([51, 53, 55, 56, 57].includes(code)) return 'Drizzle';
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'Rain';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'Snow';
  if ([95, 96, 99].includes(code)) return 'Thunderstorm';
  return 'Current weather';
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '118px',
    padding: '0 max(24px, calc((100% - 1180px) / 2))',
    background: '#071426',
    color: '#fff',
    fontFamily: 'Inter, "Segoe UI", sans-serif',
    width: '100%',
    boxSizing: 'border-box',
    position: 'relative',
    zIndex: 1000
  },
  logoLink: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '2px',
    textDecoration: 'none',
    color: '#fff'
  },
  logoImage: {
    display: 'block',
    height: '68px',
    width: '180px',
    objectFit: 'contain',
    objectPosition: 'left center'
  },
  logoText: {
    fontSize: '1.05rem',
    fontWeight: '700',
    color: '#fff',
    lineHeight: '1.05'
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '26px'
  },
  link: {
    color: 'rgba(255,255,255,0.76)',
    textDecoration: 'none',
    fontSize: '0.92rem',
    fontWeight: '700'
  },
  activeLink: { color: '#fff' },
  navCta: {
    display: 'inline-flex',
    alignItems: 'center',
    minHeight: '44px',
    padding: '0 18px',
    borderRadius: '7px',
    background: '#ee6a33',
    color: '#fff',
    textDecoration: 'none',
    fontSize: '0.92rem',
    fontWeight: '800'
  },
  toggle: {
    display: 'none',
    width: '44px',
    height: '44px',
    border: '0',
    background: 'transparent',
    cursor: 'pointer',
    position: 'relative'
  },
  toggleLine: (open, index) => ({
    position: 'absolute',
    left: '8px',
    width: '28px',
    height: '2px',
    background: '#fff',
    transition: 'all 180ms ease',
    transform: open && index === 1 ? 'translateY(8px) rotate(45deg)' : open && index === 3 ? 'translateY(-8px) rotate(-45deg)' : 'none',
    opacity: open && index === 2 ? 0 : 1,
    top: index === 1 ? '13px' : index === 2 ? '21px' : '29px'
  }),
  linksOpen: {
    display: 'flex'
  },
};

export default Navbar;