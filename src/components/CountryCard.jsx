import { Link } from 'react-router-dom'
import { useFavourites } from '../context/FavouritesContext'

function CountryCard({ country }) {
  const {
    cca3,
    flags,
    name,
    population,
    region,
    capital,
  } = country

  const { favourites, dispatch } =
    useFavourites()

  const isSaved = favourites.some(
    (fav) => fav.cca3 === cca3
  )

  function handleFavourite(e) {
    e.stopPropagation()

    if (isSaved) {
      dispatch({
        type: 'REMOVE_FAVOURITE',
        payload: cca3,
      })
    } else {
      dispatch({
        type: 'ADD_FAVOURITE',
        payload: country,
      })
    }
  }

  return (
    <article className="card">
      <Link
        to={`/country/${cca3}`}
        className="card__link"
      >
        <img
          src={flags?.svg}
          alt={`Flag of ${name?.common}`}
          className="card__flag"
        />

        <div className="card__body">
          <h3 className="card__name">{name?.common}</h3>

          <p>
            <strong>Population:</strong>{' '}
            {population?.toLocaleString()}
          </p>

          <p>
            <strong>Region:</strong> {region}
          </p>

          <p>
            <strong>Capital:</strong>{' '}
            {capital?.[0] ?? 'N/A'}
          </p>
        </div>
      </Link>

      <button
        type="button"
        onClick={handleFavourite}
        className={`fav-btn ${
          isSaved ? 'fav-btn--saved' : ''
        }`}
        aria-label={
          isSaved
            ? `Remove ${name?.common} from favourites`
            : `Save ${name?.common} to favourites`
        }
        aria-pressed={isSaved}
      >
        {isSaved ? '♥ Saved' : '♡ Save'}
      </button>
    </article>
  )
}

export default CountryCard
