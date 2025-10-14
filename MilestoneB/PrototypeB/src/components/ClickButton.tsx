import { useGameStore } from '../store/gameStore';
import './ClickButton.css';

export default function ClickButton() {
  const click = useGameStore((state) => state.click);
  const animationsEnabled = useGameStore((state) => state.settings.visual.animationsEnabled);
  
  const handleClick = () => {
    click();
  };
  
  return (
    <button 
      className={`click-button neomorph-button ${animationsEnabled ? 'animated' : ''}`}
      onClick={handleClick}
    >
      <div className="button-icon">🔧</div>
    </button>
  );
}
