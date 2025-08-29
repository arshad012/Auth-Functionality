import './App.css'
import { Store } from './redux/store'
import { Provider } from 'react-redux'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Products from './pages/Products'
import PrivateRoute from './components/PrivateRoute'

function App() {

  return (
    <Provider store={Store}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/products' element={
            <PrivateRoute>
              <Products />
            </PrivateRoute>
          } />
        </Routes>
      </BrowserRouter>
    </Provider>
  )
}

export default App
