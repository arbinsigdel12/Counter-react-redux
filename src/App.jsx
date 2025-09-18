import { useDispatch, useSelector } from 'react-redux'
import { increment,decrement,reset,incrementbyAmount, decrementbyAmount } from './redux/counter';
import './App.css'

function App() {
  const count = useSelector((state)=>state.counter.value);
  const dispatch = useDispatch();

  return (
    <>
      <h1>{count}</h1>
      
      <button onClick={()=>dispatch(increment())}>+1</button>
      <button onClick={()=>dispatch(decrement())}>-1</button>
      <button onClick={()=>dispatch(reset())}>reset</button>
      <button onClick={()=>dispatch(incrementbyAmount(5))}>+5</button>
      <button onClick={()=>dispatch(decrementbyAmount(5))}>-5</button>
    </>
  )
}

export default App
