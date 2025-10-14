import { useGameStore } from '../store/gameStore';
import './SettingsMenu.css';

export default function SettingsMenu() {
  const settingsOpen = useGameStore((state) => state.settingsOpen);
  const toggleSettings = useGameStore((state) => state.toggleSettings);
  const settings = useGameStore((state) => state.settings);
  const updateSettings = useGameStore((state) => state.updateSettings);
  const animationsEnabled = settings.visual.animationsEnabled;
  
  if (!settingsOpen) return null;
  
  const handleMusicVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const volume = parseFloat(e.target.value);
    updateSettings({
      audio: {
        ...settings.audio,
        musicVolume: volume,
      },
    });
  };
  
  const handleSfxVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const volume = parseFloat(e.target.value);
    updateSettings({
      audio: {
        ...settings.audio,
        sfxVolume: volume,
      },
    });
  };
  
  const handleAnimationToggle = () => {
    updateSettings({
      visual: {
        animationsEnabled: !animationsEnabled,
      },
    });
  };
  
  return (
    <>
      {/* 背景遮罩 */}
      <div 
        className={`menu-overlay ${animationsEnabled ? 'animated' : ''}`}
        onClick={toggleSettings}
      />
      
      {/* Settings Menu */}
      <div className={`settings-menu neomorph-card ${animationsEnabled ? 'animated' : ''}`}>
        <div className="menu-header">
          <h2>⚙️ Settings</h2>
          <button 
            className="close-button neomorph-button"
            onClick={toggleSettings}
          >
            ✕
          </button>
        </div>
        
        <div className="menu-content">
          {/* Music Volume */}
          <div className="setting-item">
            <label className="setting-label">
              <span>🎵 Music Volume</span>
              <span className="volume-value">{Math.round(settings.audio.musicVolume * 100)}%</span>
            </label>
            <input 
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={settings.audio.musicVolume}
              onChange={handleMusicVolumeChange}
              className="volume-slider"
            />
          </div>
          
          {/* SFX Volume */}
          <div className="setting-item">
            <label className="setting-label">
              <span>🔊 SFX Volume</span>
              <span className="volume-value">{Math.round(settings.audio.sfxVolume * 100)}%</span>
            </label>
            <input 
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={settings.audio.sfxVolume}
              onChange={handleSfxVolumeChange}
              className="volume-slider"
            />
          </div>
          
          {/* Animations Toggle */}
          <div className="setting-item">
            <label className="setting-label">
              <span>✨ Animations</span>
            </label>
            <div className="toggle-buttons">
              <button
                className={`toggle-button neomorph-button ${animationsEnabled ? 'active' : ''}`}
                onClick={handleAnimationToggle}
              >
                ON
              </button>
              <button
                className={`toggle-button neomorph-button ${!animationsEnabled ? 'active' : ''}`}
                onClick={handleAnimationToggle}
              >
                OFF
              </button>
            </div>
            <p className="setting-description">
              For comparison research: When OFF, all animations and transitions are skipped
            </p>
          </div>
          
          {/* Research Data */}
          <div className="research-data">
            <h3>Comparison Research Data</h3>
            <div className="data-item">
              <span>Time with animations:</span>
              <span>{Math.round(settings.research.totalTimeWithAnimations / 1000)}s</span>
            </div>
            <div className="data-item">
              <span>Time without animations:</span>
              <span>{Math.round(settings.research.totalTimeWithoutAnimations / 1000)}s</span>
            </div>
            <div className="data-item">
              <span>Toggle count:</span>
              <span>{settings.research.switchCount}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

