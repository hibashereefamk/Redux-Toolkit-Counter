// import React from 'react'
// import Usage from './components/usage'
// import { Provider } from 'react-redux'
// import store from './components/store'

// function App() {
//   return (
//     <Provider store={store}>
    
//       {/* <Usage/> */}
      
//   </Provider>
    
//   )
// }

// export default App
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment,decrement,incrementByAmount } from './components/usage'; 

export default function App() {
  const count = useSelector((state) => state.counter.value); // ✅ Access state
  const dispatch = useDispatch(); // ✅ Dispatch actions
  const [amount, setAmount] = useState(0);

  return (
    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
      <h1>Redux Toolkit Counter</h1>
      <h2>{count}</h2>

      <button onClick={() => dispatch(increment())}>+1</button>
      <button onClick={() => dispatch(decrement())}>-1</button>

      <div style={{ marginTop: '1rem' }}>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          placeholder="Enter amount"
        />
        <button onClick={() => dispatch(incrementByAmount(amount))}>
          Increment by Amount
        </button>
      </div>
    </div>
  );
}
