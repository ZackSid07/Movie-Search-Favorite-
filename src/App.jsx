import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import MovieCard from './components/MovieCard.jsx'
import { BrowserRouter, Routes, Route } from "react-router";
import './css/App.css'
import Home from './pages/Home.jsx';
import Favorites from './pages/Favorites.jsx';
import Navbar from './components/NavBar.jsx';
import { MovieProvider } from './contexts/MovieContext.jsx';



function App() {
  // const [count, setCount] = useState(0)
  const Movienumber = 2;

  return (
    <MovieProvider>
      {/* <div>
        <p>
          hello
        </p>
        <Text display={"New to react"}/>
        <Text display={"can not learn react"}/>

      </div> */}
      {/* {Movienumber == 1 ? (
        <MovieCard movie={{title: "gardian of the Galaxy", release_date: "2024"}}/>
      ):(
        <MovieCard movie={{title: "Avenger", release_date: "2022"}}/>

      )
      } */}

      {/* <Home/> */}
      
      <Navbar />
      <main className='main-content'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
      

    </MovieProvider>
  )
}

// function Text({display}) {
//   return(
//     <>
//       <div>
//         <p>{display}</p>
//       </div>
//     </>
//   )
  
// }

export default App
// export default Text
