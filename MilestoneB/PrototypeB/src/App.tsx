import { useEffect } from 'react';
import { useGameStore } from './store/gameStore';
import GridLayout from './components/GridLayout';
import WidgetDisplay from './components/WidgetDisplay';
import ClickButton from './components/ClickButton';
import ShopButton from './components/ShopButton';
import SettingsButton from './components/SettingsButton';
import DragButton from './components/DragButton';
import ShopMenu from './components/ShopMenu';
import SettingsMenu from './components/SettingsMenu';
import './App.css';

function App() {
  const { loadGame, saveGame, settings, updateProduction } = useGameStore();
  
  // 加载游戏
  useEffect(() => {
    loadGame();
  }, [loadGame]);
  
  // 自动生产（每 100ms 更新）
  useEffect(() => {
    const interval = setInterval(() => {
      updateProduction();
    }, 100);
    
    return () => clearInterval(interval);
  }, [updateProduction]);
  
  // 自动保存（每 30 秒）
  useEffect(() => {
    const interval = setInterval(() => {
      saveGame();
    }, 30000);
    
    return () => clearInterval(interval);
  }, [saveGame]);
  
  // 应用动画设置
  const appClassName = settings.visual.animationsEnabled ? '' : 'no-animations';

  return (
    <div className={`app ${appClassName}`}>
      {/* 固定顶部区域 */}
      <div className="top-bar">
        <WidgetDisplay />
        <div className="button-group">
          <SettingsButton />
          <ShopButton />
          <DragButton />
        </div>
      </div>
      
      {/* 点击按钮 */}
      <div className="click-button-container">
        <ClickButton />
      </div>
      
      {/* 网格布局 */}
      <GridLayout />
      
      {/* 商店菜单 */}
      <ShopMenu />
      
      {/* 设置菜单 */}
      <SettingsMenu />
    </div>
  );
}

export default App;
