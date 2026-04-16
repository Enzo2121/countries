import { Link, useLocation } from 'react-router-dom'

export default function Header({ favCount }) {
  const { pathname } = useLocation()

  return (
    <header className="header">
      <div className="container">
        <div className="header__inner">
          <Link to="/" className="header__logo">
            Countries
          </Link>
          <nav className="nav-tabs">
            <Link to="/" className={`nav-tab${pathname === '/' ? ' active' : ''}`}>
              Explorer
            </Link>
            <Link to="/favorites" className={`nav-tab${pathname === '/favorites' ? ' active' : ''}`}>
              ♥ Favoris
              {favCount > 0 && (
                <span style={{ fontSize: '0.7rem', background: 'var(--danger)', color: '#fff', borderRadius: 0, padding: '0 5px', marginLeft: '2px' }}>
                  {favCount}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
