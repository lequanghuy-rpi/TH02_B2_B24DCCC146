import { Routes, Route,  } from 'react-router-dom'
import Navbar from './Navbar'
import CountryLookup from './CountryLookup'
import CurrencyConverter from './CurrencyConverter'
import MovieSearch from './MovieSearch'

function App() {
  
   


  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<CountryLookup />} />
        <Route path="/currency" element={<CurrencyConverter />} />
        <Route path="/movies" element={<MovieSearch />} />
      </Routes>
    </div>
  )
}

export default App
