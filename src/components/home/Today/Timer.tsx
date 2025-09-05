import React, { useState, useEffect } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const Timer: React.FC = () => {
  const calculateTimeLeft = (): TimeLeft => {
    const difference = +new Date("2024-12-31") - +new Date();
    let timeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  return (
    <div className="flex justify-center items-end space-x-2">
      <div className="flex">
        {Object.keys(timeLeft).map((interval) => (
          <div key={interval} className="flex flex-col items-center mx-2 ">

            <span className="text-gray-500 text-lg capitalize m-8">{interval}</span>
            
            <span className="text-3xl font-semibold gap-5">
              {/* Ensuring the number has two digits */}
              {timeLeft[interval as keyof TimeLeft].toString().padStart(2, '0')}
              
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timer;
