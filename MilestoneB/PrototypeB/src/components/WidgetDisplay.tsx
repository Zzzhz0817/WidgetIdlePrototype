import { useGameStore, BigNumberUtils } from '../store/gameStore';
import './WidgetDisplay.css';

export default function WidgetDisplay() {
  const widgets = useGameStore((state) => state.widgets);
  const widgetsPerSecond = useGameStore((state) => state.widgetsPerSecond);
  const animationsEnabled = useGameStore((state) => state.settings.visual.animationsEnabled);
  
  const { text, color } = BigNumberUtils.format(widgets);
  
  const colorMap: Record<string, string> = {
    red: 'var(--widget-red)',
    orange: 'var(--widget-orange)',
    yellow: 'var(--widget-yellow)',
    green: 'var(--widget-green)',
    cyan: 'var(--widget-cyan)',
    blue: 'var(--widget-blue)',
    purple: 'var(--widget-purple)',
  };
  
  return (
    <div className={`widget-display ${animationsEnabled ? 'animated' : ''}`}>
      <div className="widget-number">
        {text}
      </div>
      <div 
        className="widget-label" 
        style={{ color: colorMap[color] || colorMap.red }}
      >
        widgets
      </div>
      {/* Temporarily hidden: widgets per second display */}
      {/* {widgetsPerSecond > 0 && (
        <div className="widgets-per-second">
          +{widgetsPerSecond.toFixed(1)}/s
        </div>
      )} */}
    </div>
  );
}

