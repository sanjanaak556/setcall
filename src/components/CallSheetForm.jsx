import { useState } from "react"
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Film,
  MapPin
} from "lucide-react"
import { getToday, getTomorrow } from "../utils/callSheet"
import CastManager from "./CastManager"
import SceneManager from "./SceneManager"

function CallSheetForm({ initialSheet, onSubmit, onCancel }) {
  const [filmName, setFilmName] = useState(initialSheet?.filmName || "")
  const [shootDayNumber, setShootDayNumber] = useState(initialSheet?.shootDayNumber || "")
  const [shootDate, setShootDate] = useState(initialSheet?.shootDate || "")
  const [location, setLocation] = useState(initialSheet?.location || "")
  const [callTime, setCallTime] = useState(initialSheet?.callTime || "")
  const [scenes, setScenes] = useState(initialSheet?.scenes || [])
  const [castMembers, setCastMembers] = useState(initialSheet?.castMembers || [])
  const [error, setError] = useState("")

  const handleSubmit = (event) => {
    event.preventDefault()
    setError("")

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

    if (shootDate <= getToday()) {
      setError(
        "Shoot date must be a future date. Please select a date from tomorrow onwards."
      )
      return
    }

    onSubmit({
      filmName,
      shootDayNumber,
      shootDate,
      location,
      callTime,
      scenes,
      castMembers
    })
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="mb-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100">
              <Film size={22} className="text-slate-700" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Production Details
              </h3>
              <p className="text-sm text-slate-500">
                Basic information about your shooting day.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label htmlFor="filmName" className="mb-2 block text-sm font-medium text-slate-700">
                Film / Project Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Film size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="filmName"
                  type="text"
                  value={filmName}
                  onChange={(event) => setFilmName(event.target.value)}
                  placeholder="Enter film or project name"
                  className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                />
              </div>
            </div>

            <div>
              <label htmlFor="shootDayNumber" className="mb-2 block text-sm font-medium text-slate-700">
                Shoot Day Number <span className="text-red-500">*</span>
              </label>
              <input
                id="shootDayNumber"
                type="number"
                min="1"
                step="1"
                value={shootDayNumber}
                onChange={(event) => setShootDayNumber(event.target.value)}
                placeholder="Example: 1"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              />
            </div>

            <div>
              <label htmlFor="shootDate" className="mb-2 block text-sm font-medium text-slate-700">
                Shoot Date <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <CalendarDays size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="shootDate"
                  type="date"
                  min={getTomorrow()}
                  value={shootDate}
                  onChange={(event) => setShootDate(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                />
              </div>
            </div>

            <div>
              <label htmlFor="location" className="mb-2 block text-sm font-medium text-slate-700">
                Shooting Location <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <MapPin size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="location"
                  type="text"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  placeholder="Enter shooting location"
                  className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                />
              </div>
            </div>

            <div>
              <label htmlFor="callTime" className="mb-2 block text-sm font-medium text-slate-700">
                General Call Time <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Clock size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="callTime"
                  type="time"
                  value={callTime}
                  onChange={(event) => setCallTime(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                />
              </div>
            </div>
          </div>
        </div>

        <SceneManager scenes={scenes} setScenes={setScenes} />
        <CastManager castMembers={castMembers} setCastMembers={setCastMembers} />

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-6">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-700"
          >
            <CheckCircle2 size={18} />
            {initialSheet ? "Update Call Sheet" : "Create Call Sheet"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  )
}

export default CallSheetForm
