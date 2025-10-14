import { useGameStore, BigNumberUtils } from '../store/gameStore';
import './ShopItem.css';

interface ShopItemProps {
  type: 'widget' | 'click-upgrade' | 'widget-upgrade' | 'special';
  id: string;
  name: string;
  description: string;
  cost: number;
  canAfford: boolean;
  canUnlock: boolean;
  currentLevel?: number;
  onPurchase: () => void;
}

export default function ShopItem({
  type,
  id,
  name,
  description,
  cost,
  canAfford,
  canUnlock,
  currentLevel,
  onPurchase,
}: ShopItemProps) {
  const animationsEnabled = useGameStore((state) => state.settings.visual.animationsEnabled);
  
  const handleClick = () => {
    if (canAfford && canUnlock) {
      onPurchase();
    }
  };
  
  const costDisplay = BigNumberUtils.format(BigNumberUtils.create(cost));
  const buttonDisabled = !canAfford || !canUnlock;
  
  return (
    <div className={`shop-item neomorph-card ${buttonDisabled ? 'disabled' : ''}`}>
      <div className="shop-item-content">
        <div className="shop-item-header">
          <h3 className="shop-item-name">
            {name}
            {currentLevel !== undefined && ` (Lv. ${currentLevel})`}
          </h3>
          {!canUnlock && (
            <span className="locked-badge">🔒 Locked</span>
          )}
        </div>
        
        <p className="shop-item-description">{description}</p>
        
        <div className="shop-item-footer">
          <div className="shop-item-cost">
            <span style={{ color: `var(--widget-${costDisplay.color})` }}>
              {costDisplay.text}
            </span>
            <span className="cost-label"> widgets</span>
          </div>
          
          <button
            className={`shop-purchase-btn neomorph-button ${animationsEnabled ? 'animated' : ''}`}
            onClick={handleClick}
            disabled={buttonDisabled}
          >
            {type === 'widget' ? 'Purchase' : 'Upgrade'}
          </button>
        </div>
        
        {!canAfford && canUnlock && (
          <div className="cannot-afford">
            Need {BigNumberUtils.format(BigNumberUtils.create(cost - BigNumberUtils.toNumber(useGameStore.getState().widgets))).text} more
          </div>
        )}
      </div>
    </div>
  );
}

