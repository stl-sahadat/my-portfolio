import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { portfolioData as initialPortfolioData } from '../data/portfolioData';

const PortfolioContext = createContext(null);

const STORAGE_KEY_DATA = 'sahadat_portfolio_master_data';
const STORAGE_KEY_ANALYTICS = 'sahadat_portfolio_analytics';
const STORAGE_KEY_VISUALS = 'sahadat_portfolio_visual_settings';

const DEFAULT_VISUAL_SETTINGS = {
  canvasBrightness: 100, // percentage 20 - 150
  glowIntensity: 100,    // percentage 20 - 150
  motionDamping: 'normal', // 'smooth' | 'normal' | 'cinematic'
  particleColor: '#ef233c',
};

const DEFAULT_ANALYTICS = {
  totalVisits: 1,
  firstVisitDate: new Date().toISOString(),
  lastVisitDate: new Date().toISOString(),
  totalTimeSpentSeconds: 0,
  clicks: {
    whatsapp: 0,
    email: 0,
    phone: 0,
    github: 0,
    linkedin: 0,
    resume: 0,
    projects: {},
  },
  deviceType: {
    desktop: 0,
    mobile: 0,
    tablet: 0,
  },
  recentLogs: [],
};

export function PortfolioProvider({ children }) {
  // 1. Portfolio Content Data
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DATA);
      if (saved) {
        const parsed = JSON.parse(saved);
        let mergedProjects = initialPortfolioData.projects.map((defProj, idx) => {
          const userProj = parsed.projects?.[idx];
          if (!userProj) return defProj;
          return {
            ...defProj,
            ...userProj,
            tags: (userProj.tags && userProj.tags.length > 0) ? userProj.tags : (defProj.tags || []),
            contributions: (userProj.contributions && userProj.contributions.length > 0) ? userProj.contributions : (defProj.contributions || []),
          };
        });

        const migrateAssetPath = (val: unknown, fallback: string) => {
          if (typeof val !== 'string' || !val) return fallback;
          if (val === '/sahadat-portrait-full.png') return '/sahadat-portrait-full.webp';
          if (val === '/myphoto-clean.png' || val === '/myphoto-nobg.png') return '/myphoto-clean.webp';
          if (val === '/sahadat-profile.jpg' || val === '/myphoto.jpg') return '/sahadat-avatar.jpg';
          return val;
        };

        return {
          ...initialPortfolioData,
          ...parsed,
          projects: mergedProjects,
          personal: {
            ...initialPortfolioData.personal,
            ...(parsed.personal || {}),
            avatarImage: migrateAssetPath(parsed.personal?.avatarImage, initialPortfolioData.personal.avatarImage),
            portraitImage: migrateAssetPath(parsed.personal?.portraitImage, initialPortfolioData.personal.portraitImage),
            youtube: (parsed.personal?.youtube && !parsed.personal.youtube.includes('@SahadatAutomation0'))
              ? parsed.personal.youtube
              : initialPortfolioData.personal.youtube,
            location: (parsed.personal?.location && !parsed.personal.location.includes('Dhaka'))
              ? parsed.personal.location
              : initialPortfolioData.personal.location,
          },
        };
      }
    } catch (e) {
      console.warn('Could not read portfolio data from localStorage', e);
    }
    return initialPortfolioData;
  });

  // 2. Visual & Display Settings
  const [visualSettings, setVisualSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_VISUALS);
      if (saved) {
        return { ...DEFAULT_VISUAL_SETTINGS, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn('Could not read visual settings from localStorage', e);
    }
    return DEFAULT_VISUAL_SETTINGS;
  });

  // 3. Telemetry & Analytics
  const [analytics, setAnalytics] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ANALYTICS);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_ANALYTICS,
          ...parsed,
          clicks: { ...DEFAULT_ANALYTICS.clicks, ...(parsed.clicks || {}) },
          deviceType: { ...DEFAULT_ANALYTICS.deviceType, ...(parsed.deviceType || {}) },
          recentLogs: Array.isArray(parsed.recentLogs) ? parsed.recentLogs : [],
        };
      }
    } catch (e) {
      console.warn('Could not read analytics from localStorage', e);
    }
    return DEFAULT_ANALYTICS;
  });

  // 4. Admin View State
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem('sahadat_admin_auth') === 'true';
  });

  // 5. Section Navigation State (no 404-prone subpath mutations on static GitHub Pages)
  const getCleanBase = () => {
    const base = import.meta.env.BASE_URL || '/';
    return base.endsWith('/') ? base.slice(0, -1) : base;
  };

  const getPageFromUrl = () => {
    if (typeof window === 'undefined') return 'home';

    const base = getCleanBase();
    let pathname = window.location.pathname.toLowerCase();
    if (base && pathname.startsWith(base.toLowerCase())) {
      pathname = pathname.slice(base.length);
    }

    const path = pathname.replace(/^\/+/, '').split('/')[0];
    if (['about', 'projects', 'skills', 'experience', 'blog', 'contact'].includes(path)) {
      return path;
    }
    return 'home';
  };

  const [currentPage, setCurrentPage] = useState(() => getPageFromUrl());

  const navigateToPage = (pageName: string) => {
    const page = (pageName || 'home').toLowerCase();
    setCurrentPage(page);

    if (page === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const targetId = page === 'projects' ? 'projects' : page;
      const el =
        document.getElementById(targetId) ||
        (page === 'projects' ? document.getElementById('websites') : null);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  useEffect(() => {
    // On initial mount, if URL arrived with a section path, scroll to it smoothly
    const initialPage = getPageFromUrl();
    if (initialPage && initialPage !== 'home') {
      setTimeout(() => {
        const targetId = initialPage === 'projects' ? 'projects' : initialPage;
        const el =
          document.getElementById(targetId) ||
          (initialPage === 'projects' ? document.getElementById('websites') : null);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 200);
    }
  }, []);

  // Sync Data to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_DATA, JSON.stringify(data));
    } catch (e) {
      console.error('Failed to save portfolio data to localStorage', e);
    }
  }, [data]);

  // Sync Visuals to localStorage & CSS Variables
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_VISUALS, JSON.stringify(visualSettings));
      // Inject CSS variables for real-time visual control
      document.documentElement.style.setProperty(
        '--canvas-opacity',
        (visualSettings.canvasBrightness / 100).toString()
      );
      document.documentElement.style.setProperty(
        '--glow-factor',
        (visualSettings.glowIntensity / 100).toString()
      );
    } catch (e) {
      console.error('Failed to apply visual settings', e);
    }
  }, [visualSettings]);

  // Track session timer and visitor stats without triggering root re-renders every 5s
  const sessionStartRef = useRef<number>(Date.now());
  const analyticsRef = useRef(analytics);
  useEffect(() => {
    analyticsRef.current = analytics;
  }, [analytics]);

  useEffect(() => {
    const width = window.innerWidth;
    const device = width < 768 ? 'mobile' : width < 1024 ? 'tablet' : 'desktop';

    setAnalytics((prev) => {
      const updated = {
        ...prev,
        totalVisits: (prev.totalVisits || 0) + 1,
        lastVisitDate: new Date().toISOString(),
        deviceType: {
          ...prev.deviceType,
          [device]: (prev.deviceType[device] || 0) + 1,
        },
      };
      try {
        localStorage.setItem(STORAGE_KEY_ANALYTICS, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });

    const flushSessionTime = () => {
      const elapsedSec = Math.floor((Date.now() - sessionStartRef.current) / 1000);
      if (elapsedSec <= 0) return;
      sessionStartRef.current = Date.now();
      const latest = analyticsRef.current;
      const updated = {
        ...latest,
        totalTimeSpentSeconds: (latest.totalTimeSpentSeconds || 0) + elapsedSec,
      };
      analyticsRef.current = updated;
      try {
        localStorage.setItem(STORAGE_KEY_ANALYTICS, JSON.stringify(updated));
      } catch (e) {}
    };

    window.addEventListener('pagehide', flushSessionTime);
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') flushSessionTime();
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      flushSessionTime();
      window.removeEventListener('pagehide', flushSessionTime);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  // Listen for route change (#admin, /admin, or /my-portfolio/admin)
  useEffect(() => {
    const checkRoute = () => {
      const base = getCleanBase().toLowerCase();
      const path = window.location.pathname.toLowerCase().replace(/\/+$/, '');
      const isRoute =
        window.location.hash === '#admin' ||
        path === '/admin' ||
        (base && path === `${base}/admin`) ||
        new URLSearchParams(window.location.search).has('admin');
      if (isRoute) {
        setIsAdminOpen(true);
      }
    };

    checkRoute();
    window.addEventListener('hashchange', checkRoute);
    window.addEventListener('popstate', checkRoute);

    // Keyboard shortcut: Ctrl + Shift + A
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        setIsAdminOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('hashchange', checkRoute);
      window.removeEventListener('popstate', checkRoute);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Event Tracker Helper
  const trackEvent = (actionType, label = '') => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const logEntry = {
      id: Date.now() + Math.random(),
      time: timestamp,
      action: actionType,
      label,
    };

    setAnalytics((prev) => {
      const currentClicks = { ...prev.clicks };
      if (actionType.toLowerCase().includes('whatsapp')) {
        currentClicks.whatsapp = (currentClicks.whatsapp || 0) + 1;
      } else if (actionType.toLowerCase().includes('email')) {
        currentClicks.email = (currentClicks.email || 0) + 1;
      } else if (actionType.toLowerCase().includes('github')) {
        currentClicks.github = (currentClicks.github || 0) + 1;
      } else if (actionType.toLowerCase().includes('linkedin')) {
        currentClicks.linkedin = (currentClicks.linkedin || 0) + 1;
      } else if (actionType.toLowerCase().includes('project')) {
        currentClicks.projects = {
          ...currentClicks.projects,
          [label]: (currentClicks.projects[label] || 0) + 1,
        };
      }

      const updated = {
        ...prev,
        clicks: currentClicks,
        recentLogs: [logEntry, ...(prev.recentLogs || [])].slice(0, 50), // keep last 50 logs
      };

      try {
        localStorage.setItem(STORAGE_KEY_ANALYTICS, JSON.stringify(updated));
      } catch (e) {}

      return updated;
    });
  };

  // Section Update Helper
  const updateSection = (sectionKey, newSectionData) => {
    setData((prev) => ({
      ...prev,
      [sectionKey]: newSectionData,
    }));
  };

  // Reset to Factory Default (caller must confirm via ConfirmActionModal)
  const resetToDefaults = () => {
    setData(initialPortfolioData);
    setVisualSettings(DEFAULT_VISUAL_SETTINGS);
    localStorage.removeItem(STORAGE_KEY_DATA);
    localStorage.removeItem(STORAGE_KEY_VISUALS);
  };

  // Authenticate Admin strictly via Backend API (no client-side hardcoded password)
  const loginAdmin = async (password: string): Promise<{ success: boolean; message: string }> => {
    const apiBase = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
    const isLocalHost =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

    if (!apiBase && !isLocalHost) {
      return {
        success: false,
        message: 'Admin backend API is not configured on this static deployment (set VITE_API_URL).',
      };
    }

    try {
      const res = await fetch(`${apiBase}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => null);
        return {
          success: false,
          message: errBody?.message || 'Invalid credentials or backend unavailable.',
        };
      }
      const result = await res.json();
      if (result.success && result.token) {
        setIsAuthenticated(true);
        sessionStorage.setItem('sahadat_admin_auth', 'true');
        sessionStorage.setItem('sahadat_admin_jwt', result.token);
        return { success: true, message: 'Authenticated successfully.' };
      }
      return { success: false, message: result?.message || 'Invalid credentials.' };
    } catch {
      return {
        success: false,
        message: 'Could not reach authentication server. Start the backend API to log in.',
      };
    }
  };

  const logoutAdmin = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('sahadat_admin_auth');
    sessionStorage.removeItem('sahadat_admin_jwt');
  };

  const closeAdmin = () => {
    setIsAdminOpen(false);
    if (window.location.hash === '#admin') {
      history.pushState(null, '', window.location.pathname);
    }
  };

  const openAdmin = () => {
    setIsAdminOpen(true);
    window.location.hash = '#admin';
  };

  return (
    <PortfolioContext.Provider
      value={{
        data,
        updateSection,
        visualSettings,
        setVisualSettings,
        analytics,
        trackEvent,
        isAdminOpen,
        openAdmin,
        closeAdmin,
        isAuthenticated,
        loginAdmin,
        logoutAdmin,
        resetToDefaults,
        currentPage,
        navigateToPage,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
}
