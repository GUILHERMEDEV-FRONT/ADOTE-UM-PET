import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

/* components*/
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import Container from './components/layout/Container.jsx'
import Message from './components/layout/Message.jsx'


/* pages */
import Login from './components/pages/Auth/Login.jsx'
import Register from './components/pages/Auth/Register.jsx'
import Home from './components/pages/Home.jsx'
import Profile from './components/pages/User/Profile.jsx'
import MyPets from './components/pages/Pet/MyPets.jsx'
import AddPet from './components/pages/Pet/AddPet.jsx'
import EditPet from './components/pages/Pet/EditPet.jsx'
import PetDetails from './components/pages/Pet/PetDetails.jsx'
import MyAdoptions from './components/pages/Pet/MyAdoptions.jsx'

/* context */
import { UserProvider } from './context/UserContext.jsx'        



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>
        <UserProvider>
        <Navbar />
        <Message />
        <Container>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/pets/mypets" element={<MyPets />} />
            <Route path="/pet/add" element={<AddPet />} />
            <Route path="/pet/edit/:id" element={<EditPet />} />
            <Route path="/pet/:id" element={<PetDetails />} />
            <Route path="/pet/myadoptions" element={<MyAdoptions />} />
            <Route path="/user/profile" element={<Profile />} />
            
          </Routes>
        </Container>
        <Footer />
        </UserProvider>
      </Router>
    </>
  )
}

export default App
