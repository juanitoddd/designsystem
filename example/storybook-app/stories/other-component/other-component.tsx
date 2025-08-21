import React from 'react';

import './other-component.css';
import { OtherComponentProps } from './other-component.types';

/** Primary UI component for user interaction */
export const OtherComponent = ({  
  backgroundColor,
  label,
  ...props
}: OtherComponentProps) => {
  return (
    <div            
      style={{ backgroundColor }}
      {...props}
    >
      {label}
    </div>
  );
};
