import { useDispatch, useSelector } from "react-redux";
import { increment } from "../slices/counterSlice";

const Home = () => {
    const count = useSelector((state: any) => state.counter.count);
    const dispatch = useDispatch();

    const incrementCount = () => {
        dispatch(increment());
    };

    return (
        <>
            <div>This is Home Page</div>

            <p>Count is {count}</p>

            <button className="bg-green-500 text-white px-4 py-2 rounded" onClick={incrementCount}>
                Increment
            </button>
        </>
    );
};

export default Home;