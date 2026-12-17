import './DigitalClock.scss';

const DigitalClock = ({ hours, minutes, seconds }) => {
    return (
        <div className="digital-clock gothic">
            <div className="clock-frame">
                {/* Декоративные готические уголки рамки */}
                <span className="corner top-left" />
                <span className="corner top-right" />
                <span className="corner bottom-left" />
                <span className="corner bottom-right" />

                <div className="screen">
                    {/* Часы */}
                    <div className="digit-group">
                        <span className="ghost-digits" aria-hidden="true">88</span>
                        <span className="active-digits">{hours}</span>
                    </div>

                    <span className="separator">:</span>

                    {/* Минуты */}
                    <div className="digit-group">
                        <span className="ghost-digits" aria-hidden="true">88</span>
                        <span className="active-digits">{minutes}</span>
                    </div>

                    <span className="separator">:</span>

                    {/* Секунды (уменьшенный блок с рубиновым акцентом) */}
                    <div className="digit-group seconds">
                        <span className="ghost-digits" aria-hidden="true">88</span>
                        <span className="active-digits">{seconds}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DigitalClock;