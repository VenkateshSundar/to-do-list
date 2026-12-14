import { useState, useRef, useEffect } from 'react';

function TimerBasic() {
  const [time, setTime] = useState(0);
  const [currentTime, setCurrentTime] = useState(() => Date.now());
  const [isRunning, setIsRunning] = useState(false);
  const interval = useRef();

  const styles = {
    parent: {
      flexDirection: 'column',
      height: '98vh',
      backgroundColor: 'cyan',
    },
    child: {
      backgroundColor: 'white',
      borderRadius: '8px',
      borderStyle: 'outset',
    },
    button: {
      fontWeight: 'bold',
      marginRight: '8px',
      justifyContent: 'center',
      cursor: 'pointer',
      border: 'none',
      width: '100px',
      height: '35px',
      borderRadius: '24px',
      borderStyle: 'inset',
      backgroundColor: 'grey',
    },
    center: {
      alignItems: 'center',
      justifyContent: 'center',
      display: 'flex',
    },
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (isRunning) {
      interval.current = setInterval(() => {
        setTime((prevTime) => prevTime + 10);
      }, 10);
    }

    return () => clearTimeout(interval.current);
  }, [isRunning]);

  const renderStopwatchComponent = (currentTime) => {
    const mins = Math.floor(currentTime / 60000);
    const secs = Math.floor((currentTime % 60000) / 1000);
    const ms = Math.floor((currentTime % 1000) / 10);

    return `\u2003${String(mins).padStart(2, 0)}:${String(secs).padStart(2, 0)}:${String(ms).padStart(2, 0)}\u2003`;
  };

  const renderClock = (time) => {
    const date = new Date(time);

    const hour = String(date.getHours()).padStart(2,0);
    const mins = String(date.getMinutes()).padStart(2,0);
    const secs = String(date.getSeconds()).padStart(2,0);

    return `\u2003${hour}:${mins}:${secs}\u2003`;
  }

  const triggerReset = () => {
    setIsRunning(false);
    setTime(0);
  };

  return (
    <div style={{ ...styles.center, ...styles.parent }}>
      <h1>Current Time</h1>
      <div style={{ ...styles.center, ...styles.child }}>
        <h2>{currentTime && renderClock(currentTime)}</h2>
      </div>
      <h1>Basic Stopwatch</h1>
      <div style={{ ...styles.center, ...styles.child }}>
        <h2>{renderStopwatchComponent(time)}</h2>
        <button
          style={{
            ...styles.button,
            backgroundColor: isRunning ? 'pink' : 'lightgreen',
          }}
          onClick={() => setIsRunning(!isRunning)}
        >
          {isRunning ? 'Stop' : 'Start'}
        </button>
        <button style={styles.button} onClick={triggerReset}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default TimerBasic;
