import { useParams, useNavigate } from 'react-router-dom'
import useCountry from '../hooks/useCountry'
import '../styles/App.css'

function CountryPage() {
  const { code } = useParams()
  const navigate = useNavigate()

  const { country, loading, error } = useCountry(code)

  if (loading) {
    return <p className="page-status">Loading country...</p>
  }

  if (error) {
    return <p className="page-status page-status--error">{error}</p>
  }

  if (!country) return null

  const {
    name,
    flags,
    population,
    region,
    subregion,
    capital,
    languages,
    currencies,
    borders,
  } = country

  const languageList = languages
    ? Object.values(languages)
    : []

  const currencyList = currencies
    ? Object.values(currencies).map((c) => c.name)
    : []

  const capitalText = capital?.[0] ?? 'N/A'
  const regionText = region ?? 'N/A'
  const subregionText = subregion ?? 'N/A'
  const languagesText = languageList.length
    ? languageList.join(', ')
    : 'N/A'
  const currenciesText = currencyList.length
    ? currencyList.join(', ')
    : 'N/A'

  return (
    <div className="country-page">
      <button
        type="button"
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="country-page__layout">
        <img
          src={flags?.svg}
          alt={`Flag of ${name?.common}`}
          className="country-page__flag"
        />

        <div className="country-page__info">
          <h2 className="country-page__name">
            {name?.common}
          </h2>

          <p className="country-page__official">
            {name?.official}
          </p>

          <div className="country-page__details">
            <div>
              <p>
                <strong>Population:</strong>{' '}
                {population?.toLocaleString()}
              </p>

              <p>
                <strong>Region:</strong> {regionText}
              </p>

              <p>
                <strong>Sub Region:</strong> {subregionText}
              </p>

              <p>
                <strong>Capital:</strong> {capitalText}
              </p>
            </div>

            <div>
              <p>
                <strong>Languages:</strong> {languagesText}
              </p>

              <p>
                <strong>Currencies:</strong> {currenciesText}
              </p>
            </div>
          </div>

          <div className="borders-section">
            <h4>Border Countries:</h4>

            {borders && borders.length > 0 ? (
              <div className="borders-list">
                {borders.map((border) => (
                  <span
                    key={border}
                    className="border-badge"
                  >
                    {border}
                  </span>
                ))}
              </div>
            ) : (
              <p>N/A</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CountryPage
