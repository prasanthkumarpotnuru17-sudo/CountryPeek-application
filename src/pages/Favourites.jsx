import { Link } from 'react-router-dom'
import { useFavourites } from '../context/FavouritesContext'
import CountryCard from '../components/CountryCard'

function Favourites() {
  const { favourites } = useFavourites()

  if (favourites.length === 0) {
    return (
      <div className="favourites-container">
        <div className="empty-state">
          <h2>No favourites saved yet</h2>
          <p>Start exploring and save your favourite countries!</p>
          <Link to="/" className="empty-state__link">
            Explore Countries
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="favourites-container">
      <h1 className="favourites__title">Saved Countries</h1>
      <div className="cards-grid">
        {favourites.map((country) => (
          <CountryCard
            key={country.cca3}
            country={country}
          />
        ))}
      </div>
    </div>
  )
}

export default Favourites
