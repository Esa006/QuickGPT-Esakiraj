import React from 'react'
import Sidebar from './components/Sidebar.jsx'
import { Routes,Route} from 'react-router-dom'
import ChatBox from './components/ChatBox.jsx'
import Community from './pages/Community.jsx'
import Credits from './pages/Credits.jsx'


const App = () => {
  return (
<>
<div className='dark:bg-gradient-to-b from[#242124] to-[#00000]
dark:text-white'>
        <div className='flex h-screen w-screen'>
  <Sidebar />
          <Routes>
            <Route path='/' element={<ChatBox/>}/>
            <Route path='/credits' element={<Credits/>}/>
            <Route path='/community' element={<Community/>}/>
          </Routes>
  </div>
</div>
</>
  )
}

export default App