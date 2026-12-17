import './AnalogClock.scss';

const ROMAN_NUMERALS = [
    'I', 'II', 'III', 'IV', 'V', 'VI',
    'VII', 'VIII', 'IX', 'X', 'XI', 'XII',
];

const AnalogClock = ({ hours, minutes, seconds }) => {
    const numHours = Number(hours) % 12;
    const numMinutes = Number(minutes);
    const numSeconds = Number(seconds);

    const secondDeg = numSeconds * 6;
    const minuteDeg = numMinutes * 6 + numSeconds * 0.1;
    const hourDeg = numHours * 30 + numMinutes * 0.5;

    const ticks = Array.from({ length: 60 }, (_, i) => i);

    return (
        <div className="analog-clock gothic">
            <div className="clock-face">
                {/* Внутренние декоративные кольца и орнамент */}
                <div className="inner-ring" />
                <div className="filigree-ring" />

                {/* 60 минутных и часовых засечек */}
                {ticks.map((tick) => (
                    <div
                        key={tick}
                        className={`tick-wrapper ${tick % 5 === 0 ? 'major' : ''}`}
                        style={{ transform: `rotate(${tick * 6}deg)` }}
                    >
                        <span className="tick" />
                    </div>
                ))}

                {/* Римские цифры */}
                {ROMAN_NUMERALS.map((num, index) => {
                    const angle = (index + 1) * 30;
                    return (
                        <div
                            key={num}
                            className="number-wrapper"
                            style={{ transform: `rotate(${angle}deg)` }}
                        >
              <span
                  className="number"
                  style={{ transform: `rotate(-${angle}deg)` }}
              >
                {num}
              </span>
                        </div>
                    );
                })}

                {/* Стрелки-клинки */}
                <div
                    className="hand hour-hand"
                    style={{ transform: `rotate(${hourDeg}deg)` }}
                />
                <div
                    className="hand minute-hand"
                    style={{ transform: `rotate(${minuteDeg}deg)` }}
                />
                <div
                    className="hand second-hand"
                    style={{ transform: `rotate(${secondDeg}deg)` }}
                />

                {/* Центральный медальон */}
                <div className="center-dot" />
            </div>
        </div>
    );
};

export default AnalogClock;