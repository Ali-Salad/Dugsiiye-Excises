import { useReducer } from 'react';

const initialState = {
  counter_A: 0, counter_B: 0
};

const reducer = (state, action) => {

  switch (action.type) {

    case 'increment':
      return { ...state, [action.counter]: state[action.counter] + 1 };

    case 'decrement':
      return {
        ...state, [action.counter]: Math.max(0, state[action.counter] - 1),

      };

    case 'reset':
      return initialState;

    default:
      return state;
  }

};


const CounterWithReducer = () => {
  const [state, dispatch] = useReducer(reducer, initialState);





  return (


    <div style={{ backgroundColor: "#54180E" }}>

      <h1 style={{ backgroundColor: "#EDA08E", padding: "20px", color: "#54180E" }}>counter A: {state.counter_A}</h1>
      <button onClick={() => dispatch({ type: 'increment', counter: 'counter_A' })}>increment A +</button>
      <button onClick={() => dispatch({ type: 'decrement', counter: 'counter_A' })} disabled={state.counter_A === 0} >decrement A -</button>
      <h1 style={{ backgroundColor: "#ED461C", padding: "20px" }}>counter : {state.counter_B}</h1>
      <button onClick={() => dispatch({ type: 'increment', counter: 'counter_B' })} >increment B +</button>
      <button onClick={() => dispatch({ type: 'decrement', counter: 'counter_B' })} disabled={state.counter_B === 0}>decrement B -</button>
      <p><button onClick={() => dispatch({ type: 'reset' })} disabled={state.counter_A === 0 && state.counter_B === 0}>Reset ALL</button></p>
    </div>
  )

}

export default CounterWithReducer;