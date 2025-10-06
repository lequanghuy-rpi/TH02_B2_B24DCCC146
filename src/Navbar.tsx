import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/">Tra cứu Quốc gia</Link>
      <Link to="/currency">Quy đổi tiền tệ</Link>
      <Link to="/movies">Tìm kiếm phim</Link>
    </nav>
  )
}

export default Navbar
