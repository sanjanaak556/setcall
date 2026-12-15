
import { useState } from "react"
import { CalendarDays, MapPin, Clock, Film } from "lucide-react"

function App() {
  // Store form values
  const [shootDate, setShootDate] = useState("")
  const [location, setLocation] = useState("")
  const [callTime, setCallTime] = useState("")
  const [filmName, setFilmName] = useState("")
  const [shootDayNumber, setShootDayNumber] = useState("")

  // Store validation and success messages
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault()

    setError("")
    setSuccess(false)

    if (
      !filmName.trim() ||
      !shootDayNumber ||
      Number(shootDayNumber) < 1 ||
      !Number.isInteger(Number(shootDayNumber)) ||
      !shootDate ||
      !location.trim() ||
      !callTime
    ) {
      setError("Please fill in all the required fields correctly.")
      return
    }

    setSuccess(true)
  }

  // Convert 24-hour time into 12-hour format
  const formatCallTime = (time) => {
    if (!time) return ""

    const [hours, minutes] = time.split(":")
    const date = new Date()

    date.setHours(Number(hours), Number(minutes))

    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    })
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">

          <a href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold tracking-wide text-white">
              SC
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                SetCall
              </h1>
              <p className="text-xs tracking-wide text-slate-500">
                PRODUCTION WORKSPACE
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 sm:flex">
            <a href="#workspace" className="text-sm font-medium text-slate-900">
              Workspace
            </a>

            <a href="#about" className="text-sm font-medium text-slate-500 transition hover:text-slate-900">
              About
            </a>
          </nav>

          <div className="flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
            <span className="text-xs font-medium text-slate-600">
              Ready to plan
            </span>
          </div>

        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">

        {/* Welcome section */}
        <section id="about" className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-slate-500">
            Your production starts here
          </p>

          <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Every shoot deserves
            <span className="text-slate-500"> a well-planned day.</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
            Organise your shoot details, scenes and cast in one simple
            digital call sheet. Keep your entire production team on the
            same page.
          </p>
        </section>

        {/* Call Sheet Form */}
        <section
          id="workspace"
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10"
        >

          <div className="mb-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100">
              <Film size={24} className="text-slate-700" />
            </div>

            <h3 className="text-2xl font-bold tracking-tight text-slate-900">
              Create a New Call Sheet
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Start by entering the basic details of your shooting day.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Film / Project Name */}
            <div>
              <label htmlFor="filmName" className="mb-2 block text-sm font-medium text-slate-700">
                Film / Project Name <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Film
                  size={18}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="filmName"
                  type="text"
                  placeholder="Enter film or project name"
                  value={filmName}
                  onChange={(e) => {
                    setFilmName(e.target.value)
                    setError("")
                    setSuccess(false)
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                />
              </div>
            </div>

            {/* Shoot Day Number */}
            <div>
              <label htmlFor="shootDayNumber" className="mb-2 block text-sm font-medium text-slate-700">
                Shoot Day Number <span className="text-red-500">*</span>
              </label>

              <input
                id="shootDayNumber"
                type="number"
                min="1"
                step="1"
                placeholder="Example: 1"
                value={shootDayNumber}
                onChange={(e) => {
                  setShootDayNumber(e.target.value)
                  setError("")
                  setSuccess(false)
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              />
            </div>

            {/* Shoot Date */}
            <div>
              <label htmlFor="shootDate" className="mb-2 block text-sm font-medium text-slate-700">
                Shoot Date <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <CalendarDays
                  size={18}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="shootDate"
                  type="date"
                  value={shootDate}
                  onChange={(e) => {
                    setShootDate(e.target.value)
                    setError("")
                    setSuccess(false)
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                />
              </div>
            </div>

            {/* Shooting Location */}
            <div>
              <label htmlFor="location" className="mb-2 block text-sm font-medium text-slate-700">
                Shooting Location <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <MapPin
                  size={18}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="location"
                  type="text"
                  placeholder="Enter shooting location"
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value)
                    setError("")
                    setSuccess(false)
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                />
              </div>
            </div>

            {/* General Call Time */}
            <div>
              <label htmlFor="callTime" className="mb-2 block text-sm font-medium text-slate-700">
                General Call Time <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Clock
                  size={18}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="callTime"
                  type="time"
                  value={callTime}
                  onChange={(e) => {
                    setCallTime(e.target.value)
                    setError("")
                    setSuccess(false)
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </p>
            )}


            {/* Success Message */}
            {success && (
              <div className="space-y-4">

                <p role="status" className="rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                  Call sheet details are ready!
                </p>

                {/* Call Sheet Preview */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-7">

                  <div className="mb-5 flex items-center justify-between">
                    <span className="rounded-full bg-slate-900 px-3 py-1.5 text-xs font-semibold tracking-wide text-white">
                      CALL SHEET
                    </span>

                    <span className="text-xs font-bold tracking-widest text-slate-500">
                      SHOOT DAY {String(Number(shootDayNumber)).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    {filmName}
                  </h3>

                  <div className="my-5 border-t border-slate-200"></div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                    <div>
                      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Shoot Date
                      </p>
                      <p className="text-sm font-semibold text-slate-800">
                        {new Date(`${shootDate}T00:00:00`).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "long",
                          year: "numeric"
                        })}
                      </p>
                    </div>

                    <div>
                      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        General Call Time
                      </p>
                      <p className="text-sm font-semibold text-slate-800">
                        {formatCallTime(callTime)}
                      </p>
                    </div>

                    <div className="sm:col-span-2">
                      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Shooting Location
                      </p>
                      <p className="text-sm font-semibold text-slate-800">
                        {location}
                      </p>
                    </div>

                  </div>
                </div>
              </div>
            )}


            {/* Submit Button */}
            <div className="border-t border-slate-100 pt-6">
              <button
                type="submit"
                className="w-full rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 sm:w-auto"
              >
                Create Call Sheet
              </button>
            </div>

          </form>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-center sm:flex-row sm:px-8">
          <p className="text-sm font-semibold text-slate-700">
            SetCall
          </p>

          <p className="text-xs text-slate-500">
            Simple planning. Smoother productions.
          </p>
        </div>
      </footer>

    </div>
  )
}

export default App
