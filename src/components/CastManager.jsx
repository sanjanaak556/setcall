import { useState } from "react"
import { CheckCircle2, Clock, Pencil, Plus, Trash2, Users, X } from "lucide-react"
import { formatCallTime } from "../utils/callSheet"

function CastManager({ castMembers, setCastMembers }) {
  const [castName, setCastName] = useState("")
  const [characterName, setCharacterName] = useState("")
  const [castCallTime, setCastCallTime] = useState("")
  const [castError, setCastError] = useState("")
  const [editingCastId, setEditingCastId] = useState(null)

  const clearDraft = () => {
    setCastName("")
    setCharacterName("")
    setCastCallTime("")
    setEditingCastId(null)
    setCastError("")
  }

  const handleAddCast = () => {
    setCastError("")

    if (!castName.trim() || !characterName.trim() || !castCallTime) {
      setCastError("Please fill in all cast details.")
      return
    }

    const duplicateCast = castMembers.some(
      (member) =>
        member.id !== editingCastId &&
        member.name.toLowerCase() === castName.trim().toLowerCase() &&
        member.character.toLowerCase() === characterName.trim().toLowerCase()
    )

    if (duplicateCast) {
      setCastError("This cast member and character already exist.")
      return
    }

    if (editingCastId !== null) {
      setCastMembers((previous) =>
        previous
          .map((member) =>
            member.id === editingCastId
              ? {
                  ...member,
                  name: castName.trim(),
                  character: characterName.trim(),
                  time: castCallTime
                }
              : member
          )
          .sort((a, b) => a.time.localeCompare(b.time))
      )
    } else {
      setCastMembers((previous) =>
        [
          ...previous,
          {
            id: Date.now(),
            name: castName.trim(),
            character: characterName.trim(),
            time: castCallTime
          }
        ].sort((a, b) => a.time.localeCompare(b.time))
      )
    }

    clearDraft()
  }

  const handleEditCast = (member) => {
    setCastName(member.name)
    setCharacterName(member.character)
    setCastCallTime(member.time)
    setEditingCastId(member.id)
    setCastError("")
    document.getElementById("castName")?.scrollIntoView({
      behavior: "smooth",
      block: "center"
    })
  }

  const handleRemoveCast = (id) => {
    setCastMembers((previous) => previous.filter((member) => member.id !== id))
    if (editingCastId === id) clearDraft()
  }

  return (
    <div className="border-t border-slate-200 pt-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100">
          <Users size={22} className="text-slate-700" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900">Cast Management</h3>
          <p className="text-sm text-slate-500">
            Manage cast members and their individual call times.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="castName" className="mb-2 block text-sm font-medium text-slate-700">
            Cast Member Name
          </label>
          <input
            id="castName"
            type="text"
            value={castName}
            onChange={(event) => setCastName(event.target.value)}
            placeholder="Example: Arjun"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
          />
        </div>
        <div>
          <label htmlFor="characterName" className="mb-2 block text-sm font-medium text-slate-700">
            Character Name
          </label>
          <input
            id="characterName"
            type="text"
            value={characterName}
            onChange={(event) => setCharacterName(event.target.value)}
            placeholder="Example: Rahul"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="castCallTime" className="mb-2 block text-sm font-medium text-slate-700">
            Individual Call Time
          </label>
          <div className="relative">
            <Clock size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              id="castCallTime"
              type="time"
              value={castCallTime}
              onChange={(event) => setCastCallTime(event.target.value)}
              className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
            />
          </div>
        </div>
      </div>

      {castError && (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
          {castError}
        </p>
      )}

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleAddCast}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700"
        >
          {editingCastId !== null ? <CheckCircle2 size={18} /> : <Plus size={18} />}
          {editingCastId !== null ? "Update Cast Member" : "Add Cast Member"}
        </button>
        {editingCastId !== null && (
          <button
            type="button"
            onClick={clearDraft}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            <X size={18} />
            Cancel
          </button>
        )}
      </div>

      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h4 className="text-sm font-bold text-slate-800">Added Cast Members</h4>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            {castMembers.length} {castMembers.length === 1 ? "Member" : "Members"}
          </span>
        </div>
        {castMembers.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center">
            <Users size={26} className="mx-auto mb-2 text-slate-400" />
            <p className="text-sm font-medium text-slate-600">No cast members added yet</p>
            <p className="mt-1 text-xs text-slate-400">
              Add your first cast member using the form above.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {castMembers.map((member) => (
              <div
                key={member.id}
                className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">{member.name}</span>
                    <span className="rounded-md bg-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700">
                      {member.character}
                    </span>
                  </div>
                  <p className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                    <Clock size={13} />
                    Call Time: {formatCallTime(member.time)}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleEditCast(member)}
                    aria-label={`Edit ${member.name}`}
                    className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                  >
                    <Pencil size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemoveCast(member.id)}
                    aria-label={`Remove ${member.name}`}
                    className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default CastManager
