import { Navigate, useLocation } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import Icon from './Icon'

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, bootstrapping } = useAuth()
  const location = useLocation()

  if (bootstrapping) {
    return (
      <div className="mx-auto flex max-w-[1140px] items-center justify-center gap-2 px-5 py-24 text-sm text-on-surface-variant" aria-live="polite">
        <Icon name="progress_activity" className="animate-spin text-[20px] text-primary" />
        სესია მოწმდება…
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return children
}
