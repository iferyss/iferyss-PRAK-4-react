import React, { useState } from 'react';
import Toggle from './components/Toggle/Toggle';

export function App() {
  const [enabled, setEnabled] = useState(false);

  const handleToggleChange = (nextValue) => {
    setEnabled(nextValue);
  };

  const appStyle = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: enabled ? '#d1f8e8' : '#f0f0f0',
    transition: 'background-color 300ms ease',
  };

  return (
    <div style={appStyle}>
      <Toggle
        defaultChecked={enabled}
        onChange={handleToggleChange}
        trackOffColor="#cccccc"
        trackOnColor="#2ecc71"
        thumbOffColor="#ffffff"
        thumbOnColor="#145a32"
        duration={300}
      />
    </div>
  );
}
