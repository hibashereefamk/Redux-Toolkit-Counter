// import { configureStore } from '@reduxjs/toolkit';

// // ✅ Initial state
// const initialState = { count: 0 };

// // ✅ Action types
// const INCREMENT = 'counter/increment';
// const DECREMENT = 'counter/decrement';

// // ✅ Action creators
// export const increment = () => ({ type: INCREMENT });
// export const decrement = () => ({ type: DECREMENT });

// // ✅ Reducer function (no createSlice)
// function counterReducer(state = initialState, action) {
//   switch (action.type) {
//     case INCREMENT:
//       return { ...state, count: state.count + 1 };
//     case DECREMENT:
//       return { ...state, count: state.count - 1 };
//     default:
//       return state;
//   }
// }

// // ✅ Create store
// const store = configureStore({
//   reducer: counterReducer,
// });

// export default store;
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './usage'; 

// ✅ Configure the Redux store
const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});

export default store;


