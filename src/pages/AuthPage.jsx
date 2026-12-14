import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router'
import Icon from '../components/Icon'
import { useAuth } from '../auth/AuthContext'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MIN_PASSWORD = 6

const inputClass =
  'w-full rounded-lg border border-outline-variant/60 bg-surface-container-low py-2.5 pr-3 pl-10 text-sm text-on-surface outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20'

export default function AuthPage() {
  const { login, register, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from ?? '/users'

  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />
  }

  function update(field) {
    return (event) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }))
      setErrors((prev) => ({ ...prev, [field]: undefined }))
      setFormError('')
    }
  }

  function switchMode(next) {
    setMode(next)
    setErrors({})
    setFormError('')
    setForm((prev) => ({ ...prev, password: '', confirm: '' }))
  }

  function validate() {
    const next = {}
    if (mode === 'register' && form.name.trim().length < 2) {
      next.name = 'სახელი უნდა შედგებოდეს მინიმუმ 2 სიმბოლოსგან.'
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      next.email = 'შეიყვანეთ სწორი ელფოსტა.'
    }
    if (form.password.length < MIN_PASSWORD) {
      next.password = `პაროლი უნდა შედგებოდეს მინიმუმ ${MIN_PASSWORD} სიმბოლოსგან.`
    }
    if (mode === 'register' && form.confirm !== form.password) {
      next.confirm = 'პაროლები არ ემთხვევა.'
    }
    return next
  }

  async function onSubmit(event) {
    event.preventDefault()
    const found = validate()
    if (Object.keys(found).length > 0) {
      setErrors(found)
      return
    }

    setSubmitting(true)
    setFormError('')
    try {
      if (mode === 'login') {
        await login({ email: form.email.trim(), password: form.password })
      } else {
        await register({
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
        })
      }
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setFormError(err.userMessage ?? 'მოთხოვნა ვერ შესრულდა.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-[1140px] px-5 py-12 md:px-8 md:py-16">
      <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_1.1fr]">
        {/* მარცხენა ახსნა */}
        <section className="relative overflow-hidden rounded-2xl bg-on-surface p-8 text-surface-container-lowest md:p-10">
          <div className="absolute -top-24 -right-20 h-64 w-64 rounded-full bg-primary-container/40 blur-2xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] tracking-wide text-primary-fixed">
              <Icon name="lock" className="text-[15px]" />
              JWT · BCRYPT
            </span>
            <h1 className="mt-5 text-3xl leading-tight font-semibold tracking-tight md:text-4xl">
              ანგარიში, რომელიც ხსნის დაცულ გვერდებს.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-surface-container-high/80">
              რეგისტრაციის შემდეგ სერვერი გიბრუნებთ JWT ტოკენს. ყოველი მოთხოვნა
              (მათ შორის <code className="font-mono text-primary-fixed">/api/users</code>)
              ამ ტოკენის გარეშე უარყოფილია.
            </p>

            <ul className="mt-8 space-y-4 text-sm">
              {[
                ['key', 'პაროლი ინახება მხოლოდ bcrypt ჰეშით'],
                ['shield_person', 'დაცული API — 401 ტოკენის გარეშე'],
                ['schedule', 'სესია იწურება 2 საათში'],
                ['logout', 'გასვლისას ტოკენი იშლება ბრაუზერიდან'],
              ].map(([icon, text]) => (
                <li key={text} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/10 text-primary-fixed">
                    <Icon name={icon} className="text-[16px]" />
                  </span>
                  <span className="text-surface-container-high/90">{text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="font-mono text-[11px] tracking-wide text-primary-fixed">
                დემო ანგარიში
              </p>
              <p className="mt-2 font-mono text-sm text-white">
                demo@geolab.ge / demo1234
              </p>
            </div>
          </div>
        </section>

        {/* ფორმა */}
        <section className="rounded-2xl border border-outline-variant/40 bg-surface-container-lowest p-6 shadow-sm md:p-8">
          <div className="mb-6 grid grid-cols-2 gap-1 rounded-lg bg-surface-container-low p-1">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`rounded-md px-4 py-2 text-sm font-medium transition ${
                mode === 'login'
                  ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
              aria-pressed={mode === 'login'}
            >
              შესვლა
            </button>
            <button
              type="button"
              onClick={() => switchMode('register')}
              className={`rounded-md px-4 py-2 text-sm font-medium transition ${
                mode === 'register'
                  ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
              aria-pressed={mode === 'register'}
            >
              რეგისტრაცია
            </button>
          </div>

          <h2 className="text-xl font-semibold tracking-tight text-on-surface">
            {mode === 'login' ? 'კეთილი იყოს თქვენი დაბრუნება' : 'შექმენით ანგარიში'}
          </h2>
          <p className="mt-1 text-sm text-on-surface-variant">
            {mode === 'login'
              ? 'შეიყვანეთ ელფოსტა და პაროლი.'
              : 'საკმარისია სახელი, ელფოსტა და პაროლი.'}
          </p>

          <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
            {mode === 'register' && (
              <Field label="სახელი" icon="person" error={errors.name}>
                <input
                  type="text"
                  value={form.name}
                  onChange={update('name')}
                  autoComplete="name"
                  placeholder="ანდრია ურუმაშვილი"
                  className={inputClass}
                />
              </Field>
            )}

            <Field label="ელფოსტა" icon="mail" error={errors.email}>
              <input
                type="email"
                value={form.email}
                onChange={update('email')}
                autoComplete="email"
                placeholder="you@example.com"
                className={inputClass}
              />
            </Field>

            <Field label="პაროლი" icon="lock" error={errors.password}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={update('password')}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                placeholder="მინიმუმ 6 სიმბოლო"
                className={inputClass}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1.5 text-on-surface-variant transition hover:bg-surface-container hover:text-on-surface"
                aria-label={showPassword ? 'პაროლის დამალვა' : 'პაროლის ჩვენება'}
              >
                <Icon name={showPassword ? 'visibility_off' : 'visibility'} className="text-[18px]" />
              </button>
            </Field>

            {mode === 'register' && (
              <Field label="პაროლის დადასტურება" icon="lock_reset" error={errors.confirm}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.confirm}
                  onChange={update('confirm')}
                  autoComplete="new-password"
                  placeholder="გაიმეორეთ პაროლი"
                  className={inputClass}
                />
              </Field>
            )}

            {formError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-error/30 bg-error-container px-3 py-2.5 text-sm text-on-error-container"
              >
                <Icon name="error" className="mt-0.5 shrink-0 text-[18px]" />
                <span>{formError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary-container px-5 py-3 text-sm font-medium text-on-primary shadow-sm transition hover:bg-primary disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Icon name="progress_activity" className="animate-spin text-[18px]" />
                  მუშავდება…
                </>
              ) : (
                <>
                  <Icon name={mode === 'login' ? 'login' : 'person_add'} className="text-[18px]" />
                  {mode === 'login' ? 'შესვლა' : 'რეგისტრაცია'}
                </>
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-on-surface-variant">
            {mode === 'login' ? (
              <>
                ანგარიში არ გაქვთ?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('register')}
                  className="font-medium text-primary underline decoration-primary/30 underline-offset-2"
                >
                  დარეგისტრირდით
                </button>
              </>
            ) : (
              <>
                უკვე გაქვთ ანგარიში?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="font-medium text-primary underline decoration-primary/30 underline-offset-2"
                >
                  შესვლა
                </button>
              </>
            )}
          </p>
        </section>
      </div>
    </div>
  )
}

function Field({ label, icon, error, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium tracking-wide text-on-surface-variant">
        {label}
      </label>
      <div className="relative">
        <Icon
          name={icon}
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[20px] text-on-surface-variant"
        />
        {children}
      </div>
      {error && (
        <p className="mt-1.5 flex items-center gap-1 text-xs text-error">
          <Icon name="error" className="text-[14px]" />
          {error}
        </p>
      )}
    </div>
  )
}
