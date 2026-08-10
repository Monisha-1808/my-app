import { useDispatch,useSelector } from "react-redux";
import { decrement } from "../slices/counterSlice";
const OrdersPage=()=>{
    const count=useSelector((state:any)=>state.counter.count)
    const dispatch=useDispatch();
    const decrementCount=()=>{
        dispatch(decrement())
    }
    return(
        <div>
            This is Orders Page
            <p>Count is {count}</p>
            <button onClick={decrementCount}>Decrement</button>
        </div>
    )
}
   
export default OrdersPage;
