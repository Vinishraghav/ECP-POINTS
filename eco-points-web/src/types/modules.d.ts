declare module '*.tsx' {
  import type { FC, ReactNode } from 'react';
  const Component: FC<any>;
  export default Component;
}

declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

declare module '*.module.scss' {
  const classes: { [key: string]: string };
  export default classes;
}

// Add any other module declarations as needed
