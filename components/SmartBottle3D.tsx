import React from 'react';

interface SmartBottle3DProps {
  waterIntake: number;
  dailyGoal: number;
  batteryLevel?: number;
}

export const SmartBottle3D: React.FC<SmartBottle3DProps> = ({ waterIntake, dailyGoal, batteryLevel = 85 }) => {
  const percentage = Math.min((waterIntake / dailyGoal) * 100, 100);
  const waterHeight = (percentage / 100) * 380; // Max height 380px based on CSS

  return (
    <div className="relative flex items-center justify-center p-10 transform scale-75 sm:scale-90 lg:scale-100 transition-transform duration-500">
      <style>{`
        .bottle-container {
            perspective: 2000px;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        
        .bottle-3d {
            width: 300px;
            height: 550px;
            position: relative;
            transform-style: preserve-3d;
            animation: rotate3d 25s infinite linear;
            margin-top: 100px; /* Space for cap */
        }
        
        @keyframes rotate3d {
            0% { transform: rotateY(0deg) rotateX(5deg); }
            100% { transform: rotateY(360deg) rotateX(5deg); }
        }
        
        .bottle-body {
            width: 300px;
            height: 550px;
            background: linear-gradient(180deg, 
                rgba(100, 200, 255, 0.25) 0%, 
                rgba(100, 200, 255, 0.4) 40%,
                rgba(50, 150, 255, 0.5) 100%);
            border-radius: 50px;
            position: absolute;
            left: 0;
            top: 0;
            box-shadow: 
                inset 0 0 80px rgba(255, 255, 255, 0.3),
                inset -20px 0 60px rgba(100, 150, 255, 0.3),
                0 30px 80px rgba(0, 0, 0, 0.3),
                0 0 30px rgba(100, 200, 255, 0.4);
            border: 3px solid rgba(255, 255, 255, 0.5);
            /* Backface visibility helps with transparency layering issues in some browsers */
            backface-visibility: hidden;
        }
        
        .bottle-neck {
            width: 140px;
            height: 80px;
            background: linear-gradient(180deg, 
                rgba(100, 200, 255, 0.3) 0%, 
                rgba(100, 200, 255, 0.4) 100%);
            position: absolute;
            left: 50%;
            top: -75px;
            transform: translateX(-50%);
            border-radius: 20px 20px 0 0;
            box-shadow: 
                inset 0 0 30px rgba(255, 255, 255, 0.2),
                0 5px 20px rgba(0, 0, 0, 0.2);
            border: 3px solid rgba(255, 255, 255, 0.5);
        }
        
        .bottle-cap {
            width: 150px;
            height: 70px;
            background: linear-gradient(180deg, #2c3e50 0%, #34495e 50%, #2c3e50 100%);
            border-radius: 20px 20px 5px 5px;
            position: absolute;
            left: 50%;
            top: -140px;
            transform: translateX(-50%) translateZ(30px);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.5);
            border: 3px solid rgba(255, 255, 255, 0.2);
        }
        
        .cap-grip {
            width: 130px;
            height: 45px;
            background: #1a252f;
            position: absolute;
            bottom: 5px;
            left: 50%;
            transform: translateX(-50%);
            border-radius: 8px;
            box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.5);
        }
        
        .grip-lines {
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: space-around;
            padding: 0 10px;
        }
        
        .grip-line {
            width: 3px;
            height: 30px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 2px;
        }
        
        .water-level {
            width: 270px;
            /* Height controlled dynamically */
            background: linear-gradient(180deg, 
                rgba(50, 150, 255, 0.6) 0%, 
                rgba(30, 120, 220, 0.75) 100%);
            position: absolute;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            border-radius: 0 0 35px 35px; /* Only round bottom initially, top handled by surface */
            /* animation: waterWave 3s ease-in-out infinite; */
            transition: height 1s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        /* Adjust border radius based on fullness for realism */
        .water-level-top-radius {
             border-radius: 35px;
        }

        .water-surface {
            width: 100%;
            height: 20px;
            background: rgba(150, 220, 255, 0.8);
            position: absolute;
            top: 0;
            left: 0;
            /* transform: translateY(-50%); */
            border-radius: 50% 50% 0 0;
            opacity: 0.8;
            box-shadow: 0 -2px 10px rgba(100, 200, 255, 0.8);
        }
        
        .water-bubble {
            width: 15px;
            height: 15px;
            background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.8), rgba(150, 220, 255, 0.4));
            border-radius: 50%;
            position: absolute;
            animation: bubble 4s ease-in-out infinite;
        }
        
        .bubble-1 { left: 20%; bottom: 10%; animation-delay: 0s; }
        .bubble-2 { left: 60%; bottom: 30%; animation-delay: 1.5s; }
        .bubble-3 { left: 40%; bottom: 50%; animation-delay: 3s; }
        
        @keyframes bubble {
            0% { transform: translateY(0) scale(1); opacity: 0; }
            10% { opacity: 0.7; }
            90% { opacity: 0.7; }
            100% { transform: translateY(-300px) scale(0.5); opacity: 0; }
        }
        
        .display-screen {
            width: 180px;
            height: 100px;
            background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
            border-radius: 18px;
            position: absolute;
            left: 50%;
            top: 25%;
            transform: translateX(-50%) translateZ(40px);
            box-shadow: 
                0 8px 30px rgba(0, 0, 0, 0.6),
                inset 0 2px 5px rgba(255, 255, 255, 0.2);
            border: 4px solid #34495e;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            color: #00ffff;
            font-weight: bold;
            backface-visibility: hidden;
        }
        
        .screen-text {
            font-size: 36px;
            text-shadow: 0 0 15px #00ffff;
            animation: pulse 2s ease-in-out infinite;
            font-weight: 900;
        }
        
        .screen-subtext {
            font-size: 10px;
            margin-top: 4px;
            opacity: 0.9;
            letter-spacing: 2px;
            text-transform: uppercase;
        }
        
        .screen-icons {
            display: flex;
            gap: 10px;
            margin-top: 8px;
        }
        
        .screen-icon {
            width: 16px;
            height: 16px;
            background: rgba(0, 255, 255, 0.3);
            border-radius: 4px;
            box-shadow: 0 0 5px rgba(0, 255, 255, 0.5);
        }
        
        @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.8; transform: scale(0.98); }
        }
        
        .speaker-grill {
            width: 220px;
            height: 50px;
            background: linear-gradient(180deg, #2c3e50 0%, #1a252f 100%);
            border-radius: 30px;
            position: absolute;
            left: 50%;
            bottom: 12%;
            transform: translateX(-50%) translateZ(40px);
            box-shadow: 
                inset 0 3px 15px rgba(0, 0, 0, 0.7),
                0 5px 20px rgba(0, 0, 0, 0.4);
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            border: 3px solid #34495e;
            padding: 0 15px;
            backface-visibility: hidden;
        }
        
        .speaker-hole {
            width: 5px;
            height: 25px;
            background: #0a0f14;
            border-radius: 3px;
            box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.8);
        }
        
        .button {
            width: 45px;
            height: 45px;
            background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);
            border-radius: 50%;
            position: absolute;
            transform: translateZ(40px);
            box-shadow: 
                0 5px 15px rgba(0, 0, 0, 0.5),
                inset 0 2px 5px rgba(255, 255, 255, 0.3);
            border: 3px solid #34495e;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 18px;
            backface-visibility: hidden;
        }
        
        .button:hover {
            transform: translateZ(45px) scale(1.05);
            box-shadow: 0 8px 25px rgba(52, 152, 219, 0.7);
        }
        
        .btn-power {
            right: -25px;
            top: 18%;
        }
        
        .btn-volume {
            left: -25px;
            top: 28%;
        }
        
        .btn-sync {
            right: -25px;
            bottom: 28%;
            background: linear-gradient(135deg, #9b59b6 0%, #8e44ad 100%);
        }
        
        .led-indicator {
            width: 12px;
            height: 12px;
            background: #2ecc71;
            border-radius: 50%;
            position: absolute;
            top: 12%;
            right: 40px;
            transform: translateZ(40px);
            box-shadow: 
                0 0 20px #2ecc71,
                0 0 40px rgba(46, 204, 113, 0.5);
            animation: blink 2s ease-in-out infinite;
            backface-visibility: hidden;
        }
        
        @keyframes blink {
            0%, 100% { opacity: 1; box-shadow: 0 0 20px #2ecc71; }
            50% { opacity: 0.4; box-shadow: 0 0 10px #2ecc71; }
        }
        
        .handle {
            width: 80px;
            height: 180px;
            border: 15px solid rgba(44, 62, 80, 0.9);
            border-radius: 40px;
            position: absolute;
            right: -50px;
            top: 12%;
            transform: translateZ(-20px);
            box-shadow: 
                -8px 8px 25px rgba(0, 0, 0, 0.4),
                inset -3px 3px 10px rgba(0, 0, 0, 0.3);
        }
        
        .measurement-lines {
            position: absolute;
            right: 30px;
            top: 20%;
            height: 60%;
            display: flex;
            flex-direction: column;
            justify-content: space-around;
            transform: translateZ(35px);
            backface-visibility: hidden;
        }
        
        .measure-line {
            display: flex;
            align-items: center;
            gap: 5px;
        }
        
        .measure-tick {
            width: 15px;
            height: 2px;
            background: rgba(255, 255, 255, 0.6);
        }
        
        .measure-label {
            font-size: 10px;
            color: rgba(255, 255, 255, 0.7);
            font-weight: bold;
        }

        /* Responsive Fixes */
        @media (max-width: 640px) {
            .bottle-3d {
                 margin-top: 60px;
                 transform: scale(0.7);
            }
        }
      `}</style>
      
      <div className="bottle-container">
        <div className="bottle-3d">
            {/* Bottle Cap */}
            <div className="bottle-cap">
                <div className="cap-grip">
                    <div className="grip-lines">
                        <div className="grip-line"></div>
                        <div className="grip-line"></div>
                        <div className="grip-line"></div>
                        <div className="grip-line"></div>
                        <div className="grip-line"></div>
                    </div>
                </div>
            </div>
            
            {/* Bottle Neck */}
            <div className="bottle-neck"></div>
            
            {/* Main Bottle Body */}
            <div className="bottle-body">
                {/* Water Inside */}
                <div className="water-level" style={{ height: `${Math.max(40, waterHeight)}px` }}>
                    <div className="water-surface"></div>
                    <div className="water-bubble bubble-1"></div>
                    <div className="water-bubble bubble-2"></div>
                    <div className="water-bubble bubble-3"></div>
                </div>
                
                {/* Measurement Lines */}
                <div className="measurement-lines">
                    <div className="measure-line">
                        <div className="measure-tick"></div>
                        <div className="measure-label">750ml</div>
                    </div>
                    <div className="measure-line">
                        <div className="measure-tick"></div>
                        <div className="measure-label">500ml</div>
                    </div>
                    <div className="measure-line">
                        <div className="measure-tick"></div>
                        <div className="measure-label">250ml</div>
                    </div>
                </div>
                
                {/* LED Indicator */}
                <div className="led-indicator" style={{ backgroundColor: batteryLevel < 20 ? '#e74c3c' : '#2ecc71' }}></div>
                
                {/* Display Screen */}
                <div className="display-screen">
                    <div className="screen-text">{waterIntake}</div>
                    <div className="screen-subtext">{percentage}% HYDRATED</div>
                    <div className="screen-icons">
                        <div className="screen-icon" style={{ opacity: 1 }}></div>
                        <div className="screen-icon" style={{ opacity: batteryLevel > 50 ? 1 : 0.3 }}></div>
                        <div className="screen-icon" style={{ opacity: batteryLevel > 80 ? 1 : 0.3 }}></div>
                    </div>
                </div>
                
                {/* Speaker Grill */}
                <div className="speaker-grill">
                    {[...Array(10)].map((_, i) => (
                        <div key={i} className="speaker-hole"></div>
                    ))}
                </div>
                
                {/* Control Buttons */}
                <div className="button btn-power" title="Power">
                    <span className="text-white text-xl">⏻</span>
                </div>
                <div className="button btn-volume" title="Music">
                     <span className="text-white text-lg">♪</span>
                </div>
                <div className="button btn-sync" title="Sync">
                     <span className="text-white text-lg">⟳</span>
                </div>
            </div>
            
            {/* Handle */}
            <div className="handle"></div>
        </div>
      </div>
    </div>
  );
};
