import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, MicOff, Volume2, Type } from 'lucide-react';

const COMMANDS = [
  { cmd: 'go to dashboard / home', desc: '"Go to dashboard"' },
  { cmd: 'open courses', desc: '"Open courses"' },
  { cmd: 'read lesson / play audio', desc: '"Read lesson"' },
  { cmd: 'next chapter', desc: '"Next chapter"' },
  { cmd: 'previous chapter', desc: '"Previous chapter"' },
  { cmd: 'sign out / logout', desc: '"Sign out"' },
  { cmd: 'type [text]', desc: '"Dictate into focused fields"' },
  { cmd: 'press tab / press enter', desc: '"Keyboard emulation"' },
];

let globalRecognition = null;
let globalIsListening = false;
const listeners = new Set();

const VoiceIndicator = () => {
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(true);
  const [lastCmd, setLastCmd] = useState('');
  const [showHelp, setShowHelp] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      setSupported(false);
      return;
    }

    const update = (state) => setListening(state);
    listeners.add(update);
    setListening(globalIsListening);

    return () => listeners.delete(update);
  }, []);

  const toggle = () => {
    if (!supported) return;
    if (globalIsListening) {
      globalRecognition?.stop();
      globalIsListening = false;
      listeners.forEach(l => l(false));
    } else {
      startRecognition(navigate, setLastCmd);
      globalIsListening = true;
      listeners.forEach(l => l(true));
    }
  };

  if (!supported) return null;

  return (
    <>
      {showHelp && (
        <div
          className="fixed bottom-28 right-4 z-50 rounded-2xl shadow-2xl p-6 w-80 animate-fade-up"
          style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}
          role="dialog"
          aria-label="Voice Commands Help"
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg flex items-center gap-2" style={{ color: 'var(--text)' }}>
              <Volume2 size={18} /> Voice Commands
            </h3>
            <button onClick={() => setShowHelp(false)} className="text-xs font-bold px-2 py-1 rounded hover:bg-gray-100" style={{ color: 'var(--text-muted)' }}>✕</button>
          </div>
          
          <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider mb-2 opacity-50" style={{ color: 'var(--text)' }}>Navigation</h4>
              <ul className="space-y-1.5">
                {COMMANDS.slice(0, 6).map(c => (
                  <li key={c.cmd} className="text-sm flex justify-between gap-2" style={{ color: 'var(--text-muted)' }}>
                    <span className="font-semibold" style={{ color: 'var(--text)' }}>{c.desc}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="border-t pt-3" style={{ borderColor: 'var(--border)' }}>
              <h4 className="text-xs font-black uppercase tracking-wider mb-2 opacity-50" style={{ color: 'var(--text)' }}>Interaction</h4>
              <ul className="space-y-1.5 text-sm" style={{ color: 'var(--text-muted)' }}>
                <li><strong style={{ color: 'var(--text)' }}>Dictate:</strong> Just speak into any focused input field</li>
                <li><strong style={{ color: 'var(--text)' }}>"Press Tab":</strong> Focus next element</li>
                <li><strong style={{ color: 'var(--text)' }}>"Press Enter":</strong> Click current element</li>
                <li><strong style={{ color: 'var(--text)' }}>"Clear field":</strong> Delete text in focused input</li>
              </ul>
            </div>
          </div>

          {lastCmd && (
            <div className="mt-4 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
              <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>Last heard:</p>
              <div className="bg-blue-50 px-3 py-2 rounded-lg border border-blue-100 italic text-sm" style={{ color: 'var(--primary)', background: 'rgba(37,99,235,0.05)' }}>
                "{lastCmd}"
              </div>
            </div>
          )}
        </div>
      )}

      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-2">
        <button
          onClick={() => setShowHelp(v => !v)}
          className="text-xs px-3 py-1.5 rounded-full font-bold shadow-md hover:shadow-lg transition-all"
          style={{ background: 'var(--card-bg)', color: 'var(--text)', border: '1px solid var(--border)' }}
          aria-label="Toggle voice commands help"
        >
          {showHelp ? 'Hide Commands' : '🎙️ Voice Guide'}
        </button>
        <button
          onClick={toggle}
          className={`voice-indicator shadow-2xl ${listening ? 'active' : 'inactive'}`}
          aria-label={listening ? 'Voice navigation active. Click to stop.' : 'Click to start voice navigation'}
          title={listening ? 'Listening… Click to stop' : 'Start voice navigation'}
        >
          {listening ? <Mic size={24} color="white" /> : <MicOff size={24} color="white" />}
        </button>
        <span className="text-xs font-black uppercase tracking-tighter" style={{ color: listening ? '#22c55e' : 'var(--text-muted)' }}>
          {listening ? 'Listening' : 'Voice Off'}
        </span>
      </div>
    </>
  );
};

export function startRecognition(navigate, onCommand) {
  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) return;
  if (globalRecognition) { try { globalRecognition.stop(); } catch (e) {} }

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SR();
  recognition.continuous = true;
  recognition.interimResults = false;
  recognition.lang = 'en-US';

  recognition.onresult = (event) => {
    const transcript = event.results[event.results.length - 1][0].transcript.trim();
    const cmd = transcript.toLowerCase();
    
    if (onCommand) onCommand(transcript);
    console.log('🎙️ Voice Match:', transcript);

    // 1. Check for global navigation commands first
    if (cmd.includes('dashboard') || cmd.includes('home')) {
      navigate('/dashboard'); return;
    } 
    if (cmd.includes('all courses') || (cmd === 'open courses') || (cmd === 'open course')) {
      navigate('/courses'); return;
    }
    if (cmd.includes('sign out') || cmd.includes('logout') || cmd.includes('log out')) {
      localStorage.removeItem('token'); localStorage.removeItem('user'); navigate('/login'); return;
    }
    if (cmd.includes('sign in') || cmd.includes('login')) {
      navigate('/login'); return;
    }
    if (cmd.includes('register') || cmd.includes('sign up')) {
      navigate('/register'); return;
    }
    if (cmd.includes('accessibility') || cmd.includes('settings')) {
      navigate('/accessibility'); return;
    }

    // 2. Action commands
    if (cmd.includes('next chapter')) {
      document.getElementById('next-chapter-btn')?.click(); return;
    }
    if (cmd.includes('previous chapter') || cmd.includes('prev chapter')) {
      document.getElementById('prev-chapter-btn')?.click(); return;
    }
    if (cmd.includes('read lesson') || cmd.includes('play audio') || cmd.includes('start reading') || cmd.includes('stop reading')) {
      document.getElementById('read-lesson-btn')?.click(); return;
    }

    // 3. Keyboard Emulation
    if (cmd === 'press tab' || cmd === 'next field' || cmd === 'tab') {
      const focusable = Array.from(document.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'));
      const index = focusable.indexOf(document.activeElement);
      const next = focusable[index + 1] || focusable[0];
      next.focus();
      return;
    }
    if (cmd === 'press enter' || cmd === 'submit' || cmd === 'select' || cmd === 'click') {
      if (document.activeElement && typeof document.activeElement.click === 'function') {
        document.activeElement.click();
      }
      return;
    }

    // 4. Input Dictation (Fallback)
    const active = document.activeElement;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable)) {
      if (cmd === 'clear field' || cmd === 'delete all') {
        active.value = '';
        active.dispatchEvent(new Event('input', { bubbles: true }));
      } else {
        // Format common things like "at gmail dot com" -> "@gmail.com"
        const formatted = transcript
          .replace(/ at /g, '@')
          .replace(/ dot /g, '.')
          .replace(/ space /g, ' ');
          
        active.value = active.value ? `${active.value}${formatted}` : formatted;
        active.dispatchEvent(new Event('input', { bubbles: true }));
      }
      return;
    }
  };

  recognition.onerror = (e) => { 
    if (e.error !== 'aborted') console.error('Speech error:', e.error); 
  };
  
  recognition.onend = () => {
    if (globalIsListening) {
      try { recognition.start(); } catch(e) {}
    }
  };
  
  recognition.start();
  globalRecognition = recognition;
}

export default VoiceIndicator;
