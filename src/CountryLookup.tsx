import { useEffect, useState } from 'react'
import axios from 'axios'

interface Country {
  name: { common: string }
  flags: { png: string }
  population: number
  region: string
}

const CountryLookup = () => {
  const [countries, setCountries] = useState<Country[]>([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    axios
      .get('https://restcountries.com/v3.1/all?fields=name,flags,population,region')
      .then(res => setCountries(res.data))
      .catch(err => console.error(err))
  }, [])

  const filtered = countries.filter(c =>
    c.name.common.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <h2>Ứng dụng Tra cứu Quốc gia</h2>
      <input
        type="text"
        placeholder="Nhập tên quốc gia..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <div className="grid">
        {filtered.map((c, i) => (
          <div key={i} className="card">
            <img src={c.flags.png} alt={c.name.common} />
            <h3>{c.name.common}</h3>
            <p>Dân số: {c.population.toLocaleString()}</p>
            <p>Khu vực: {c.region}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CountryLookup
