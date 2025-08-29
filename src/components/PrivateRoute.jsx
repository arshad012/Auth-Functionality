import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function PrivateRoute({children}) {
    const navigate = useNavigate();
    const {isAuthenticated} = useSelector(state => state.loginReducer);

    useEffect(() => {
        if(!isAuthenticated) {
            return navigate('/');
        }
    }, [isAuthenticated]);

    return children;
}

export default PrivateRoute
