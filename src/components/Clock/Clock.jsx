import './Clock.scss'
import {useEffect, useState} from "react";
import DigitalClock from "./digitalClock/DigitalClock.jsx";
import AnalogClock from "./analogClock/AnalogClock.jsx";

let Clock = (props) => {
    
    const [currentHours, setCurrentHours] = useState('00');
    const [currentMinutes, setCurrentMinutes] = useState('00');
    const [currentSeconds, setCurrentSeconds] = useState('00');
    
    useEffect(() => {
        
        const timerId = setInterval(() => {
            
            let hours = new Date().getHours();
            setCurrentHours(hours.toString().padStart(2, '0'))
            
            let minutes = new Date().getMinutes();
            setCurrentMinutes(minutes.toString().padStart(2, '0'))
            
            let seconds = new Date().getSeconds();
            setCurrentSeconds(seconds.toString().padStart(2, '0'))
            
        }, 1000);
        
        return () => clearInterval(timerId);
        
    }, [])
    
    return (
        <div className="clock-container">
            <h3 className="clock-header">{props.title}</h3>
            {
                props.mode === 'digital' && <DigitalClock hours={currentHours}
                                                        minutes={currentMinutes}
                                                        seconds={currentSeconds} />
            }
            {
                props.mode === 'analog' && <AnalogClock hours={currentHours}
                                                       minutes={currentMinutes}
                                                       seconds={currentSeconds}/>
            }
        </div>
    )
}

export default Clock;