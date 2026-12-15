import { useReducer } from 'react';

function App() {
  const counterReducer = (initialState, action) => {
    switch (action.type) {
      case 'increment':
        return initialState + 1;
      case 'decrement':
        return initialState - 1;
      default:
        return 0;
    }
  };

  const [updatedCounter, counterDispatch] = useReducer(counterReducer, 0);

  const styles = {
    parentDiv: {
      height: '90vh',
      justifyContent: 'center',
      display: 'flex',
      flexDirection: 'column',
    },
    centerAlignDiv: { alignItems: 'center', justifySelf: 'center' },
    button: { borderRadius: '4px', borderStyle: 'outset', marginLeft: '8px' },
  };

  return (
    <div style={{ ...styles.centerAlignDiv, ...styles.parentDiv }}>
      <h1 style={styles.centerAlignDiv}>Counter - useReducer</h1>
      <div style={{ ...styles.centerAlignDiv, display: 'flex' }}>
        <button
          style={styles.button}
          disabled={updatedCounter < 1}
          onClick={() => counterDispatch({ type: 'decrement' })}
        >
          Decrement
        </button>
        <h3>{`\u2003${updatedCounter}\u2003`}</h3>
        <button
          style={styles.button}
          onClick={() => counterDispatch({ type: 'increment' })}
        >
          Increment
        </button>
        <button style={styles.button} onClick={() => counterDispatch({type: ''})}>Reset</button>
      </div>
    </div>
  );
}

export default App;
