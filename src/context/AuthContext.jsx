/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useReducer,
  useEffect,
  useContext,
} from 'react'

const AuthContext = createContext()

function authReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, isAuthenticated: true, user: action.payload }
    case 'LOGOUT':
      return { ...state, isAuthenticated: false, user: null }
    default:
      return state
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, {
    isAuthenticated: false,
    user: null,
  })

  useEffect(() => {
    const user = localStorage.getItem('user')
    if (user) {
      dispatch({ type: 'LOGIN', payload: JSON.parse(user) })
    }
  }, [])

  const login = (user) => {
    localStorage.setItem('user', JSON.stringify(user))
    dispatch({ type: 'LOGIN', payload: user })
  }

  const logout = () => {
    localStorage.removeItem('user')
    dispatch({ type: 'LOGOUT' })
  }

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}