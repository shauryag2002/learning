import { useRecoilState, useSetRecoilState } from 'recoil';
import { countAtom } from '../../../store/atoms/count';

const Two = () => {
    // const { setCount } = useContext(CountContext);
    const [count, setCount] = useRecoilState(countAtom);
    return (
        <>
            <button onClick={() => setCount((prevCount) => prevCount + 1)}>Increment</button>
            <button onClick={() => setCount((prevCount) => prevCount - 1)}>Decrement</button>
        </>
    )
}

export default Two