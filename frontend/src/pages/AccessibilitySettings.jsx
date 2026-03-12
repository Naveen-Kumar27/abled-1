import React from 'react';
import { Sun, Moon, ZoomIn, Contrast, Mic, Type, Check } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';

const ToggleCard = ({ icon: Icon, title, desc, enabled, onToggle, accentColor = 'var(--primary)' }) => (
  <div
    className="card p-6 flex items-center justify-between gap-4 cursor-pointer group"
    onClick={onToggle}
    role="switch"
    aria-checked={enabled}
    aria-label={title}
    tabIndex={0}
    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onToggle(); } }}
  >
    <div className="flex items-center gap-4">
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${enabled ? 'shadow-lg' : ''}`}
        style={{ background: enabled ? accentColor : 'var(--bg)' }}
      >
        <Icon size={22} color={enabled ? 'white' : 'var(--text-muted)'} />
      </div>
      <div>
        <h3 className="font-bold text-base" style={{ color: 'var(--text)' }}>{title}</h3>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{desc}</p>
      </div>
    </div>
    <div
      className="w-12 h-6 rounded-full relative flex-shrink-0 transition-all duration-300 shadow-inner"
      style={{ background: enabled ? accentColor : 'var(--border)' }}
    >
      <span
        className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all duration-300"
        style={{ left: enabled ? 'calc(100% - 1.375rem)' : '2px' }}
      />
    </div>
  </div>
);

const VoiceCommand = ({ command, desc }) => (
  <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'var(--bg)' }}>
    <span className="font-mono text-sm font-bold px-2 py-1 rounded" style={{ background: 'rgba(37,99,235,0.1)', color: 'var(--primary)' }}>
      "{command}"
    </span>
    <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{desc}</span>
  </div>
);

const AccessibilitySettings = () => {
  const { darkMode, setDarkMode, largeFont, setLargeFont, highContrast, setHighContrast } = useAccessibility();

  const voiceCommands = [
    { command: 'Go to dashboard', desc: 'Navigate to your dashboard' },
    { command: 'Open courses', desc: 'View all learning courses' },
    { command: 'Read lesson', desc: 'Start text-to-speech for the current chapter' },
    { command: 'Next chapter', desc: 'Navigate to the next chapter' },
    { command: 'Previous chapter', desc: 'Navigate to the previous chapter' },
    { command: 'Sign out', desc: 'Log out of your account' },
    { command: 'Accessibility', desc: 'Open accessibility settings' },
    { command: 'Sign in', desc: 'Go to the login page' },
    { command: 'Sign up', desc: 'Go to the registration page' },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-black mb-2" style={{ color: 'var(--text)' }}>
          ♿ Accessibility Settings
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          Customize your experience. All settings are saved automatically and persist across sessions.
        </p>
      </div>

      {/* Display Settings */}
      <section className="mb-10" aria-labelledby="display-settings">
        <h2 id="display-settings" className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--text)' }}>
          <Type size={20} style={{ color: 'var(--primary)' }} /> Display Settings
        </h2>
        <div className="space-y-4">
          <ToggleCard
            icon={darkMode ? Moon : Sun}
            title="Dark Mode"
            desc="Reduces eye strain in low-light environments"
            enabled={darkMode}
            onToggle={() => setDarkMode(!darkMode)}
            accentColor="#1d4ed8"
          />
          <ToggleCard
            icon={ZoomIn}
            title="Large Font Mode"
            desc="Increases text size across the entire platform"
            enabled={largeFont}
            onToggle={() => setLargeFont(!largeFont)}
            accentColor="#7c3aed"
          />
          <ToggleCard
            icon={Contrast}
            title="High Contrast Mode"
            desc="Maximum contrast for visually impaired users"
            enabled={highContrast}
            onToggle={() => setHighContrast(!highContrast)}
            accentColor="#111827"
          />
        </div>
      </section>

      {/* Status Summary */}
      <div className="card p-6 mb-10" aria-label="Current accessibility settings summary">
        <h2 className="text-lg font-bold mb-4" style={{ color: 'var(--text)' }}>🎯 Current Configuration</h2>
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Dark Mode', value: darkMode, icon: '🌙' },
            { label: 'Large Font', value: largeFont, icon: '🔡' },
            { label: 'High Contrast', value: highContrast, icon: '◑' },
          ].map(({ label, value, icon }) => (
            <div key={label} className="text-center p-4 rounded-xl" style={{ background: 'var(--bg)' }}>
              <div className="text-2xl mb-2">{icon}</div>
              <div className="text-xs font-semibold mb-1" style={{ color: 'var(--text-muted)' }}>{label}</div>
              <div
                className="text-sm font-bold"
                style={{ color: value ? '#22c55e' : 'var(--text-muted)' }}
              >
                {value ? '✓ ON' : '○ OFF'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Voice Navigation */}
      <section aria-labelledby="voice-commands">
        <h2 id="voice-commands" className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--text)' }}>
          <Mic size={20} style={{ color: 'var(--primary)' }} /> Voice Navigation Commands
        </h2>
        <div className="card p-6">
          <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
            Use the 🎙️ microphone button (bottom-right corner) to activate voice navigation, then speak any command below:
          </p>
          <div className="space-y-2">
            {voiceCommands.map(vc => (
              <VoiceCommand key={vc.command} command={vc.command} desc={vc.desc} />
            ))}
          </div>
        </div>
      </section>

      {/* Keyboard Navigation */}
      <section className="mt-10" aria-labelledby="kbd-nav">
        <h2 id="kbd-nav" className="text-lg font-bold mb-4" style={{ color: 'var(--text)' }}>
          ⌨️ Keyboard Navigation
        </h2>
        <div className="card p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { key: 'Tab', desc: 'Move to next interactive element' },
              { key: 'Shift + Tab', desc: 'Move to previous element' },
              { key: 'Enter / Space', desc: 'Activate button or link' },
              { key: 'Arrow Keys', desc: 'Navigate within components' },
              { key: 'Escape', desc: 'Close dialogs or menus' },
              { key: 'Alt + 1', desc: 'Skip to main content' },
            ].map(({ key, desc }) => (
              <div key={key} className="flex items-center gap-3">
                <kbd className="px-2 py-1 text-xs font-bold rounded border" style={{ borderColor: 'var(--border)', background: 'var(--bg)', color: 'var(--text)' }}>
                  {key}
                </kbd>
                <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <p className="mt-8 text-xs text-center" style={{ color: 'var(--text-muted)' }}>
        All settings are automatically saved to your browser's local storage.
      </p>
    </div>
  );
};

export default AccessibilitySettings;
