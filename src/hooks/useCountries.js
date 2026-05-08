import { useState, useEffect } from 'react';

export function useCountries() {
  const [countries, setCountries] = useState([]);
  
  return { countries };
}
