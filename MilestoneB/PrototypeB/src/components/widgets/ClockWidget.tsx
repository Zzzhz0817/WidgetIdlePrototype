import { useState, useEffect } from 'react';
import widgetsConfig from '../../config/widgets.json';
import './ClockWidget.css';

interface ClockWidgetProps {
  widgetId: string;
  widgetType: string;
  level: number;
}

export default function ClockWidget({ widgetId, widgetType, level }: ClockWidgetProps) {
  const [time, setTime] = useState(new Date());
  
  // Update time every second
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);
  
  // Get widget config
  const config = widgetsConfig.widgets.find(w => w.id === widgetType);
  if (!config) return null;
  
  // Calculate clock hands
  const hours = time.getHours() % 12;
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();
  
  const hourAngle = (hours * 30) + (minutes * 0.5);
  const minuteAngle = minutes * 6;
  const secondAngle = seconds * 6;
  
  return (
    <div 
      className="clock-widget neomorph-card"
    >
      <div className="clock-face">
        <div className="clock-center"></div>
        {/* Hour hand */}
        <div 
          className="clock-hand hour-hand"
          style={{ 
            transform: `rotate(${hourAngle}deg)`,
            backgroundColor: config.color 
          }}
        ></div>
        {/* Minute hand */}
        <div 
          className="clock-hand minute-hand"
          style={{ 
            transform: `rotate(${minuteAngle}deg)`,
            backgroundColor: config.color 
          }}
        ></div>
      </div>
      
      {/* Temporarily hidden: widget name and level */}
      {/* <div className="widget-info">
        <div className="widget-name">{config.name}</div>
        <div className="widget-level">Lv. {level}</div>
      </div> */}
    </div>
  );
}
