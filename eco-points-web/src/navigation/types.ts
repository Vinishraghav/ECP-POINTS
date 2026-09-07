// src/navigation/types.ts

// Define the route parameters for the application
export type RootStackParamList = {
  // Public routes
  '/': undefined;  // Landing page
  '/login': undefined;
  '/signup': undefined;
  
  // Protected routes
  '/dashboard': undefined;
  '/lessons': undefined;
  '/lessons/:id': { id: string; title?: string };
  
  // Fallback route
  '*': undefined;
};

// Type for route names
export type RouteName = keyof RootStackParamList;
