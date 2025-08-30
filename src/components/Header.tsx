import { Link } from 'react-router'
import '../App.css'

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          <h1>RooKitchen</h1>
        </Link>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/recipes">Recipes</Link>
          <Link to="/about">About</Link>
        </nav>
      </div>
    </header>
  )
}

export default Header