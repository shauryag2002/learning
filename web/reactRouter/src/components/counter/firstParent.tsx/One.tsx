import { useRecoilValue } from 'recoil'
import { countAtom } from '../../../store/atoms/count'

const One = () => {
    const count = useRecoilValue(countAtom)
    return (
        <div>
            {count}
        </div>
    )
}

export default One