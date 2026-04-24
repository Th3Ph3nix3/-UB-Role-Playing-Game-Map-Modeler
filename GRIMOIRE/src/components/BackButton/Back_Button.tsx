import { useNavigate } from "react-router-dom";


const BackButton = function(){
    const navigate = useNavigate();

    const handleReturn = () => {
        navigate(-1);
    }

    return <button className="BackButton" onClick={handleReturn}>
        &lt; Back
    </button>
}

export default BackButton;