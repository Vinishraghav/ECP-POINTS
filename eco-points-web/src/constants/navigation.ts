// src/constants/navigation.ts

// Base route paths
export const ROUTES = {
  // Public routes
  LANDING: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  
  // Protected routes - these should match the parent route in App.tsx
  DASHBOARD: '/dashboard',
  
  // Sub-routes - these will be appended to the parent route
  DASHBOARD_HOME: 'home',
  DASHBOARD_LESSONS: 'lessons',
  
  // Helper function to generate full paths
  get FULL_PATHS() {
    return {
      DASHBOARD_HOME: `${this.DASHBOARD}/${this.DASHBOARD_HOME}`,
      DASHBOARD_LESSONS: `${this.DASHBOARD}/${this.DASHBOARD_LESSONS}`,
      LESSON_DETAIL: (id: string) => `${this.DASHBOARD}/${this.DASHBOARD_LESSONS}/${id}`
    };
  },
  
  // Fallback route
  NOT_FOUND: '*',
} as const;

// Type for navigation items
export type NavigationItem = {
  path: string;
  title: string;
  protected: boolean;
};

// Navigation items for the main navigation
// This defines the main navigation items that appear in the header
// and their display names and icons

export const NAV_ITEMS: NavigationItem[] = [
  {
    path: ROUTES.FULL_PATHS.DASHBOARD_HOME,
    title: 'Dashboard',
    protected: true,
  },
  {
    path: ROUTES.FULL_PATHS.DASHBOARD_LESSONS,
    title: 'Lessons',
    protected: true,
  },
];

// Page titles for different routes
export const PAGE_TITLES: Record<string, string> = {
  [ROUTES.DASHBOARD]: 'Eco Dashboard',
  [ROUTES.LESSONS]: 'Eco Lessons',
  [ROUTES.LOGIN]: 'Login',
  [ROUTES.SIGNUP]: 'Sign Up',
  [ROUTES.LANDING]: 'Welcome to EcoPoints',
};

// Helper function to get page title from path
export const getPageTitle = (path: string): string => {
  return PAGE_TITLES[path] || 'EcoPoints';
};
