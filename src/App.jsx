import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Popular from './pages/Popular'
import Toprated from './pages/Toprated'
import Trending from './pages/Trending'
import Footer from './components/Footer'
import NowPlaying from './pages/NowPlaying'

const App = () => {



  return (
    <>
      <Header />
      <div className='px-3 lg:px-0'>
        <Routes >
          <Route path='/' element={<Home />} />
          <Route path='trending' element={<Trending />} />
          <Route path='/popular' element={<Popular />} />
          <Route path='/top-rated' element={<Toprated />} />
          <Route path='/now-playing' element={<NowPlaying />} />
        </Routes>
      </div>
      <Footer />
    </>
  )
}

export default App