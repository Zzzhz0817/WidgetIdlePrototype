import { useGameStore } from '../store/gameStore';
import './TopButtons.css';

export default function SettingsButton() {
  const toggleSettings = useGameStore((state) => state.toggleSettings);
  const settingsOpen = useGameStore((state) => state.settingsOpen);
  
  return (
    <button 
      className={`top-button neomorph-button ${settingsOpen ? 'active' : ''}`}
      onClick={toggleSettings}
      title="Settings"
    >
      ⚙️
    </button>
  );
}

