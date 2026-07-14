import React, { useState } from 'react';
import { WindowManagerProvider } from './context/WindowManager';
import { Desktop } from './components/Desktop';
import { Taskbar } from './components/Taskbar';
import { BootScreen } from './components/BootScreen';
import { LoginScreen } from './components/LoginScreen';

function App() {
  const [bootState, setBootState] = useState<'booting' | 'login' | 'os'>('booting');

  return (
    <div className="app-root">
      {bootState === 'booting' && <BootScreen onComplete={() => setBootState('login')} />}
      {bootState === 'login' && <LoginScreen onLogin={() => setBootState('os')} />}
      {bootState === 'os' && (
        <WindowManagerProvider>
          <div className="app-os-container">
            <Taskbar />
            <Desktop />
          </div>
        </WindowManagerProvider>
      )}
    </div>
  );
}

export default App;
