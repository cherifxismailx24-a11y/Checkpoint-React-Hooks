import { Rating } from "@mui/material"
import { Button } from "react-bootstrap"

const FilterMovies = ({setFiTitle, setNjoum, fiTitle, njoum}) => {

    const handleRest = () => {
        setFiTitle('')
        setNjoum(0)
    }

    return(
        <div>
            <input value={fiTitle} type="text" onChange={(e)=> setFiTitle(e.target.value)} />
            <Rating value={njoum} onChange={(e) => setNjoum(e.target.value)}/>
            <Button variant= "alert" onClick={handleRest}>Rest</Button>
        </div>
    )
}

export default FilterMovies