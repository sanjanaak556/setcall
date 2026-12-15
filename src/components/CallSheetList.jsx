import { useState } from "react"
import {
  CalendarDays,
  Clock,
  Eye,
  Film,
  MapPin,
  Pencil,
  Plus,
  Search,
  Trash2
} from "lucide-react"
import { formatCallTime, formatDate, isEditable } from "../utils/callSheet"

function CallSheetList({ sheets, onCreate, onView, onEdit, onDelete }) {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredSheets = sheets
    .filter((sheet) =>
      `${sheet.filmName} ${sheet.location}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => b.id - a.id)

  return (
    <>
      <section className="mb-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-slate-500">
          Your production starts here
        </p>
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              My Call Sheets
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
              Create and manage all your shooting day call sheets in one place.
            </p>
          </div>
          <button
            type="button"
            onClick={onCreate}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            <Plus size={18} />
            Create New Call Sheet
          </button>
        </div>
      </section>

      <section>
        {sheets.length > 0 && (
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Saved Call Sheets
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                {sheets.length} {sheets.length === 1 ? "call sheet" : "call sheets"} saved
              </p>
            </div>
            <div className="relative w-full sm:max-w-xs">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search call sheets..."
                aria-label="Search call sheets"
                className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
              />
            </div>
          </div>
        )}

        {sheets.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100">
              <Film size={28} className="text-slate-500" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              No call sheets yet
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
              Create your first call sheet to organise your shooting day, scenes and cast.
            </p>
            <button
              type="button"
              onClick={onCreate}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700"
            >
              <Plus size={18} />
              Create Call Sheet
            </button>
          </div>
        ) : filteredSheets.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            No matching call sheets found.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredSheets.map((sheet) => {
              const canEdit = isEditable(sheet.shootDate)

              return (
                <article
                  key={sheet.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-5 flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100">
                      <Film size={22} className="text-slate-700" />
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        canEdit
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {canEdit ? "Upcoming" : "Past / Today"}
                    </span>
                  </div>

                  <h3 className="truncate text-lg font-bold text-slate-900">
                    {sheet.filmName}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Shoot Day {sheet.shootDayNumber}
                  </p>

                  <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
                    <p className="flex items-center gap-2 text-sm text-slate-600">
                      <CalendarDays size={16} className="shrink-0 text-slate-400" />
                      {formatDate(sheet.shootDate)}
                    </p>
                    <p className="flex items-center gap-2 text-sm text-slate-600">
                      <Clock size={16} className="shrink-0 text-slate-400" />
                      {formatCallTime(sheet.callTime)}
                    </p>
                    <p className="flex items-center gap-2 text-sm text-slate-600">
                      <MapPin size={16} className="shrink-0 text-slate-400" />
                      <span className="truncate">{sheet.location}</span>
                    </p>
                    <div className="flex gap-4 pt-1 text-xs text-slate-500">
                      <span>{sheet.scenes?.length || 0} Scenes</span>
                      <span>{sheet.castMembers?.length || 0} Cast Members</span>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => onView(sheet)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
                    >
                      <Eye size={16} />
                      View
                    </button>
                    <button
                      type="button"
                      onClick={() => onEdit(sheet)}
                      disabled={!canEdit}
                      title={!canEdit ? "Only future-dated call sheets can be edited" : "Edit call sheet"}
                      aria-label={`Edit ${sheet.filmName}`}
                      className="inline-flex items-center justify-center rounded-lg border border-slate-300 p-2.5 text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <Pencil size={17} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(sheet)}
                      aria-label={`Delete ${sheet.filmName}`}
                      className="inline-flex items-center justify-center rounded-lg border border-slate-300 p-2.5 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>

                  {!canEdit && (
                    <p className="mt-3 text-xs text-slate-400">
                      Editing is disabled because the shoot date is today or has passed.
                    </p>
                  )}
                </article>
              )
            })}
          </div>
        )}
      </section>
    </>
  )
}

export default CallSheetList
