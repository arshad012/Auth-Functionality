import { useSelector, useDispatch } from "react-redux"
import { not_authenticate } from '../redux/slice'

function Products() {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector(state => state.loginReducer);

  const handleLogout = () => {

    dispatch(
      not_authenticate(false)
    )
  }

  return (
    <div>
      <p>Products page</p>
      <p>Is user authenticated :- {isAuthenticated ? 'Yes' : 'No'}</p>

      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Products