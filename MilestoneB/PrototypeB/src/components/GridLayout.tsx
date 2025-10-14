import { useGameStore } from '../store/gameStore';
import ClockWidget from './widgets/ClockWidget';
import './GridLayout.css';

export default function GridLayout() {
  const ownedWidgets = useGameStore((state) => state.ownedWidgets);
  
  return (
    <div className="grid-layout">
      <div className="grid-container">
        {ownedWidgets.length === 0 ? (
          <div className="grid-placeholder">
            Widgets will appear here
          </div>
        ) : (
          ownedWidgets.map((widget) => (
            <div key={widget.id} className="grid-item">
              <ClockWidget 
                widgetId={widget.id}
                widgetType={widget.type}
                level={widget.level}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

