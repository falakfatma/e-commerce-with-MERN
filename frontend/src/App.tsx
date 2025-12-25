import { Route, Routes } from 'react-router'
import { useAppSelector, useAppDispatch } from './store/hooks';

import HomePage from './pages/HomePage.tsx'
import ProfilePage from './pages/ProfilePage.tsx'
import RegistratonPage from './pages/RegistrationPage.tsx'
import toast from 'react-hot-toast'

function App() {
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();

  // function getData() {
  //   fetch('http://localhost:4000/api/login', {
  //     method: 'GET',
  //     headers: {
  //       'Content-Type': 'application/json',
  //     },
  //   })
  //     .then((res) => res.json())
  //     .then((data) => {
  //       console.log(data)
  //     })
  //     .catch((err) => {
  //       console.log(err)
  //     })
  // }
  return (
    <div>
      {/* <button onClick={()=> toast.success("congo")} className='btn btn-primary'>Toast</button> */}
      {isAuthenticated ? (
        <p>Welcome {user?.username}!</p>
      ) : (
        <p>Please login</p>
      )}
      <Routes>
        {/* <Route path='/' element={<RegistratonPage />} />
        <Route path='/profile' element={<ProfilePage />} />
        <Route path='/products' element={<HomePage />} /> */}
      </Routes>

    </div>
  )
}

export default App;