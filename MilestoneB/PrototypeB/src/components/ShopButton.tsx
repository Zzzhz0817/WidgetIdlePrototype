import { useGameStore } from '../store/gameStore';
import './TopButtons.css';

export default function ShopButton() {
  const toggleShop = useGameStore((state) => state.toggleShop);
  const shopOpen = useGameStore((state) => state.shopOpen);
  
  return (
    <button 
      className={`top-button neomorph-button ${shopOpen ? 'active' : ''}`}
      onClick={toggleShop}
      title="Shop"
    >
      🛒
    </button>
  );
}

