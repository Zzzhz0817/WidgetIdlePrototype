import { useGameStore, BigNumberUtils } from '../store/gameStore';
import ShopItem from './ShopItem';
import widgetsConfig from '../config/widgets.json';
import upgradesConfig from '../config/upgrades.json';
import './ShopMenu.css';

export default function ShopMenu() {
  const shopOpen = useGameStore((state) => state.shopOpen);
  const toggleShop = useGameStore((state) => state.toggleShop);
  const animationsEnabled = useGameStore((state) => state.settings.visual.animationsEnabled);
  
  const widgets = useGameStore((state) => state.widgets);
  const canAfford = useGameStore((state) => state.canAfford);
  const clickLevel = useGameStore((state) => state.clickLevel);
  const ownedWidgets = useGameStore((state) => state.ownedWidgets);
  const clickUpgrades = useGameStore((state) => state.clickUpgrades);
  
  const purchaseWidget = useGameStore((state) => state.purchaseWidget);
  const upgradeWidget = useGameStore((state) => state.upgradeWidget);
  const upgradeClick = useGameStore((state) => state.upgradeClick);
  const purchaseSpecialUpgrade = useGameStore((state) => state.purchaseSpecialUpgrade);
  
  if (!shopOpen) return null;
  
  // Format widgets display
  const { text: widgetsText, color: widgetsColor } = BigNumberUtils.format(widgets);
  
  const colorMap: Record<string, string> = {
    red: 'var(--widget-red)',
    orange: 'var(--widget-orange)',
    yellow: 'var(--widget-yellow)',
    green: 'var(--widget-green)',
    cyan: 'var(--widget-cyan)',
    blue: 'var(--widget-blue)',
    purple: 'var(--widget-purple)',
  };
  
  // Calculate click upgrade cost
  const clickUpgradeCost = upgradesConfig.clickButton.basic.baseCost * 
    Math.pow(upgradesConfig.clickButton.basic.costMultiplier, clickLevel);
  
  // Get next widget to unlock
  const nextWidget = widgetsConfig.widgets.find(w => w.unlockOrder === ownedWidgets.length + 1);
  
  // Get upgradeable widgets
  const upgradeableWidgets = ownedWidgets.map(owned => {
    const config = widgetsConfig.widgets.find(w => w.id === owned.type);
    if (!config) return null;
    
    const cost = config.upgrades.basic.baseCost * 
      Math.pow(config.upgrades.basic.costMultiplier, owned.level);
    
    return {
      widget: owned,
      config,
      cost,
    };
  }).filter(Boolean);
  
  // Get available click special upgrades (only show unlocked ones)
  const availableClickSpecialUpgrades = upgradesConfig.clickButton.special.filter(upgrade => {
    // Check if not already owned
    const notOwned = 
      (upgrade.id === 'click_aftershock' && !clickUpgrades.aftershock) ||
      (upgrade.id === 'click_enhanced_aftershock' && !clickUpgrades.enhancedAftershock) ||
      (upgrade.id === 'click_expanded_zone' && !clickUpgrades.expandedZone) ||
      (upgrade.id === 'click_rapid_fire' && !clickUpgrades.rapidFire) ||
      (upgrade.id === 'click_global_clicking' && !clickUpgrades.globalClicking);
    
    // Check if unlocked (required level met)
    const isUnlocked = clickLevel >= upgrade.requiredLevel;
    
    return notOwned && isUnlocked;
  });
  
  // Get available widget special upgrades
  const availableWidgetSpecialUpgrades = ownedWidgets.flatMap(widget => {
    const config = widgetsConfig.widgets.find(w => w.id === widget.type);
    if (!config) return [];
    
    return config.upgrades.special
      .filter((upgrade: any) => {
        // Check if not already owned
        const notOwned = !widget.specialUpgrades.includes(upgrade.id);
        // Check if unlocked (required level met)
        const isUnlocked = widget.level >= upgrade.requiredLevel;
        return notOwned && isUnlocked;
      })
      .map((upgrade: any) => ({
        ...upgrade,
        widgetId: widget.id,
        widgetName: config.name,
      }));
  });
  
  return (
    <>
      {/* Background Overlay */}
      <div 
        className={`menu-overlay ${animationsEnabled ? 'animated' : ''}`}
        onClick={toggleShop}
      />
      
      {/* Shop Menu */}
      <div className={`shop-menu neomorph-card ${animationsEnabled ? 'animated' : ''}`}>
        <div className="menu-header">
          <h2>🛒 Shop</h2>
          <button 
            className="close-button neomorph-button"
            onClick={toggleShop}
          >
            ✕
          </button>
        </div>
        
        <div className="shop-widgets-display">
          <span className="shop-widgets-label">You have: </span>
          <span 
            className="shop-widgets-amount"
            style={{ color: colorMap[widgetsColor] || colorMap.red }}
          >
            {widgetsText}
          </span>
          <span className="shop-widgets-label"> widgets</span>
        </div>
        
        <div className="menu-content">
          {/* Click Button Upgrade */}
          <ShopItem
            type="click-upgrade"
            id="click_basic"
            name="Click Power"
            description={upgradesConfig.clickButton.basic.description}
            cost={clickUpgradeCost}
            canAfford={canAfford(clickUpgradeCost)}
            canUnlock={true}
            currentLevel={clickLevel}
            onPurchase={upgradeClick}
          />
          
          {/* Click Special Upgrades */}
          {availableClickSpecialUpgrades.map(upgrade => (
            <ShopItem
              key={upgrade.id}
              type="special"
              id={upgrade.id}
              name={upgrade.name}
              description={upgrade.description}
              cost={upgrade.cost}
              canAfford={canAfford(upgrade.cost)}
              canUnlock={clickLevel >= upgrade.requiredLevel}
              onPurchase={() => purchaseSpecialUpgrade(upgrade.id)}
            />
          ))}
          
          {/* Widget Upgrades */}
          {upgradeableWidgets.map((item: any) => (
            <ShopItem
              key={item.widget.id}
              type="widget-upgrade"
              id={item.widget.id}
              name={`${item.config.name} Upgrade`}
              description={`Increase ${item.config.name} production`}
              cost={item.cost}
              canAfford={canAfford(item.cost)}
              canUnlock={true}
              currentLevel={item.widget.level}
              onPurchase={() => upgradeWidget(item.widget.id)}
            />
          ))}
          
          {/* Widget Special Upgrades */}
          {availableWidgetSpecialUpgrades.map((upgrade: any) => (
            <ShopItem
              key={upgrade.id}
              type="special"
              id={upgrade.id}
              name={`${upgrade.widgetName}: ${upgrade.name}`}
              description={upgrade.description}
              cost={upgrade.cost}
              canAfford={canAfford(upgrade.cost)}
              canUnlock={true}
              onPurchase={() => purchaseSpecialUpgrade(upgrade.id)}
            />
          ))}
          
          {/* Next Widget Purchase */}
          {nextWidget && (
            <ShopItem
              type="widget"
              id={nextWidget.id}
              name={`Purchase ${nextWidget.name}`}
              description={nextWidget.description}
              cost={nextWidget.initialCost}
              canAfford={canAfford(nextWidget.initialCost)}
              canUnlock={true}
              onPurchase={() => purchaseWidget(nextWidget.id)}
            />
          )}
          
          {ownedWidgets.length === 0 && !nextWidget && (
            <div className="shop-placeholder">
              No upgrades available yet
            </div>
          )}
        </div>
      </div>
    </>
  );
}
