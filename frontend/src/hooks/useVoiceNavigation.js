import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Lightweight hook — voice engine is managed by VoiceIndicator singleton.
 * This hook is kept for backwards compatibility; the real logic lives in VoiceIndicator.jsx.
 */
const useVoiceNavigation = () => {
  // No-op: VoiceIndicator.jsx manages the global recognition engine.
  return null;
};

export default useVoiceNavigation;
