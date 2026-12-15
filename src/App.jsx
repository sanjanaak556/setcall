
import { useState, useEffect } from "react"
import {
  CalendarDays,
  MapPin,
  Clock,
  Film,
  Plus,
  Trash2,
  Clapperboard,
  Users,
  CheckCircle2,
  Printer,
  Share2,
  Pencil,
  X,
  FilePlus2
} from "lucide-react"

// Load data from a shared URL or browser storage
const getInitialData = () => {
  try {
    const hash = window.location.hash

    if (hash.startsWith("#sheet=")) {
      const sharedData = JSON.parse(
        decodeURIComponent(hash.slice(7))
      )

      if (
        sharedData &&
        typeof sharedData === "object" &&
        sharedData.success === true
      ) {
        return { data: sharedData, shared: true }
      }
    }
  } catch (error) {
    console.error("Unable to load shared call sheet:", error)
  }

  try {
    const savedData = localStorage.getItem("setcallData")

    return {
      data: savedData ? JSON.parse(savedData) : {},
      shared: false
    }
  } catch (error) {
    console.error("Unable to load saved call sheet:", error)

    return { data: {}, shared: false }
  }
}

// Format 24-hour time into AM/PM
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

// Reusable Call Sheet Preview
function CallSheetPreview({
  data,
  onPrint,
  onShare,
  sharedView = false,
  shareMessage = ""
}) {
  const {
    filmName,
    shootDayNumber,
    shootDate,
    location,
    callTime,
    scenes,
    castMembers
  } = data

  return (
    <div className="space-y-4">

      {!sharedView && (
        <p
          role="status"
          className="rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
        >
          Call sheet details are ready!
        </p>
      )}

      <div className="print-area rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-7">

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

        <div className="my-5 border-t border-slate-200" />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Shoot Date
            </p>

            <p className="text-sm font-semibold text-slate-800">
              {shootDate
                ? new Date(`${shootDate}T00:00:00`).toLocaleDateString(
                    "en-IN",
                    {
                      day: "numeric",
                      month: "long",
                      year: "numeric"
                    }
                  )
                : ""}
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

        {/* Scene Schedule */}
        <div className="mt-8 border-t border-slate-200 pt-6">

          <h4 className="mb-4 text-lg font-bold text-slate-900">
            Scene Schedule
          </h4>

          {!scenes?.length ? (
            <p className="text-sm text-slate-500">
              No scenes scheduled.
            </p>
          ) : (
            <div className="space-y-3">
              {scenes.map((scene) => (
                <div
                  key={scene.id}
                  className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
                >
                  <div className="sm:w-28">
                    <p className="text-xs font-bold uppercase text-slate-500">
                      Scene {scene.sceneNumber}
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {formatCallTime(scene.time)}
                    </p>
                  </div>

                  <p className="text-sm text-slate-700">
                    {scene.description}
                  </p>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Cast Schedule */}
        <div className="mt-8 border-t border-slate-200 pt-6">

          <h4 className="mb-4 text-lg font-bold text-slate-900">
            Cast Call Schedule
          </h4>

          {!castMembers?.length ? (
            <p className="text-sm text-slate-500">
              No cast members added.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[400px] text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                    <th className="px-3 py-3 font-semibold">
                      Cast Member
                    </th>

                    <th className="px-3 py-3 font-semibold">
                      Character
                    </th>

                    <th className="px-3 py-3 font-semibold">
                      Call Time
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {castMembers.map((member) => (
                    <tr
                      key={member.id}
                      className="border-b border-slate-200 last:border-0"
                    >
                      <td className="px-3 py-3 text-sm font-semibold text-slate-800">
                        {member.name}
                      </td>

                      <td className="px-3 py-3 text-sm text-slate-600">
                        {member.character}
                      </td>

                      <td className="px-3 py-3 text-sm font-semibold text-slate-800">
                        {formatCallTime(member.time)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>

      </div>

      <div className="no-print flex flex-wrap justify-end gap-3">

        {!sharedView && (
          <button
            type="button"
            onClick={onShare}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
          >
            <Share2 size={18} />
            Share Call Sheet
          </button>
        )}

        <button
          type="button"
          onClick={onPrint}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          <Printer size={18} />
          Print Call Sheet
        </button>

      </div>

      {shareMessage && (
        <p
          role="status"
          className="no-print rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
        >
          {shareMessage}
        </p>
      )}

    </div>
  )
}

function App() {
  const [initialData] = useState(getInitialData)

  const savedData = initialData.data
  const isSharedView = initialData.shared

  const [shootDate, setShootDate] = useState(savedData.shootDate || "")
  const [location, setLocation] = useState(savedData.location || "")
  const [callTime, setCallTime] = useState(savedData.callTime || "")
  const [filmName, setFilmName] = useState(savedData.filmName || "")
  const [shootDayNumber, setShootDayNumber] = useState(
    savedData.shootDayNumber || ""
  )

  const [scenes, setScenes] = useState(savedData.scenes || [])
  const [sceneNumber, setSceneNumber] = useState("")
  const [sceneDescription, setSceneDescription] = useState("")
  const [sceneTime, setSceneTime] = useState("")
  const [sceneError, setSceneError] = useState("")
  const [editingSceneId, setEditingSceneId] = useState(null)

  const [castMembers, setCastMembers] = useState(
    savedData.castMembers || []
  )
  const [castName, setCastName] = useState("")
  const [characterName, setCharacterName] = useState("")
  const [castCallTime, setCastCallTime] = useState("")
  const [castError, setCastError] = useState("")
  const [editingCastId, setEditingCastId] = useState(null)

  const [error, setError] = useState("")
  const [success, setSuccess] = useState(savedData.success || false)
  const [shareMessage, setShareMessage] = useState("")

  // Automatically save creator's data in browser storage
  useEffect(() => {
    if (isSharedView) return

    const callSheetData = {
      filmName,
      shootDayNumber,
      shootDate,
      location,
      callTime,
      scenes,
      castMembers,
      success
    }

    try {
      localStorage.setItem(
        "setcallData",
        JSON.stringify(callSheetData)
      )
    } catch (error) {
      console.error("Unable to save call sheet:", error)
    }
  }, [
    isSharedView,
    filmName,
    shootDayNumber,
    shootDate,
    location,
    callTime,
    scenes,
    castMembers,
    success
  ])

  // Current Call Sheet data
  const callSheetData = {
    filmName,
    shootDayNumber,
    shootDate,
    location,
    callTime,
    scenes,
    castMembers,
    success
  }

  // Create Call Sheet
  const handleSubmit = (e) => {
    e.preventDefault()

    setError("")
    setShareMessage("")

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
      setSuccess(false)
      return
    }

    setSuccess(true)
  }

  // Create a fresh Call Sheet
  const handleNewCallSheet = () => {
    const confirmed = window.confirm(
      "Start a new Call Sheet? Your current Call Sheet will be cleared from this browser."
    )

    if (!confirmed) return

    setFilmName("")
    setShootDayNumber("")
    setShootDate("")
    setLocation("")
    setCallTime("")

    setScenes([])
    setCastMembers([])

    setSceneNumber("")
    setSceneDescription("")
    setSceneTime("")
    setSceneError("")
    setEditingSceneId(null)

    setCastName("")
    setCharacterName("")
    setCastCallTime("")
    setCastError("")
    setEditingCastId(null)

    setError("")
    setSuccess(false)
    setShareMessage("")
  }

  // Add or update a scene
  const handleAddScene = () => {
    setSceneError("")

    if (
      !sceneNumber.trim() ||
      !sceneDescription.trim() ||
      !sceneTime
    ) {
      setSceneError("Please fill in all scene details.")
      return
    }

    const duplicateScene = scenes.some(
      (scene) =>
        scene.id !== editingSceneId &&
        scene.sceneNumber.toLowerCase() ===
          sceneNumber.trim().toLowerCase()
    )

    if (duplicateScene) {
      setSceneError("This scene number already exists.")
      return
    }

    if (editingSceneId !== null) {
      setScenes((previousScenes) =>
        previousScenes
          .map((scene) =>
            scene.id === editingSceneId
              ? {
                  ...scene,
                  sceneNumber: sceneNumber.trim(),
                  description: sceneDescription.trim(),
                  time: sceneTime
                }
              : scene
          )
          .sort((a, b) => a.time.localeCompare(b.time))
      )
    } else {
      const newScene = {
        id: Date.now(),
        sceneNumber: sceneNumber.trim(),
        description: sceneDescription.trim(),
        time: sceneTime
      }

      setScenes((previousScenes) =>
        [...previousScenes, newScene].sort((a, b) =>
          a.time.localeCompare(b.time)
        )
      )
    }

    setSceneNumber("")
    setSceneDescription("")
    setSceneTime("")
    setEditingSceneId(null)
  }

  // Edit an existing scene
  const handleEditScene = (scene) => {
    setSceneNumber(scene.sceneNumber)
    setSceneDescription(scene.description)
    setSceneTime(scene.time)
    setEditingSceneId(scene.id)
    setSceneError("")

    document.getElementById("sceneNumber")?.scrollIntoView({
      behavior: "smooth",
      block: "center"
    })
  }

  // Cancel scene editing
  const cancelSceneEdit = () => {
    setSceneNumber("")
    setSceneDescription("")
    setSceneTime("")
    setEditingSceneId(null)
    setSceneError("")
  }

  // Remove a scene
  const handleRemoveScene = (id) => {
    setScenes((previousScenes) =>
      previousScenes.filter((scene) => scene.id !== id)
    )

    if (editingSceneId === id) {
      cancelSceneEdit()
    }
  }

  // Add or update a cast member
  const handleAddCast = () => {
    setCastError("")

    if (
      !castName.trim() ||
      !characterName.trim() ||
      !castCallTime
    ) {
      setCastError("Please fill in all cast details.")
      return
    }

    const duplicateCast = castMembers.some(
      (member) =>
        member.id !== editingCastId &&
        member.name.toLowerCase() === castName.trim().toLowerCase() &&
        member.character.toLowerCase() ===
          characterName.trim().toLowerCase()
    )

    if (duplicateCast) {
      setCastError("This cast member and character already exist.")
      return
    }

    if (editingCastId !== null) {
      setCastMembers((previousMembers) =>
        previousMembers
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
      const newCastMember = {
        id: Date.now(),
        name: castName.trim(),
        character: characterName.trim(),
        time: castCallTime
      }

      setCastMembers((previousMembers) =>
        [...previousMembers, newCastMember].sort((a, b) =>
          a.time.localeCompare(b.time)
        )
      )
    }

    setCastName("")
    setCharacterName("")
    setCastCallTime("")
    setEditingCastId(null)
  }

  // Edit an existing cast member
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

  // Cancel cast editing
  const cancelCastEdit = () => {
    setCastName("")
    setCharacterName("")
    setCastCallTime("")
    setEditingCastId(null)
    setCastError("")
  }

  // Remove a cast member
  const handleRemoveCast = (id) => {
    setCastMembers((previousMembers) =>
      previousMembers.filter((member) => member.id !== id)
    )

    if (editingCastId === id) {
      cancelCastEdit()
    }
  }

  // Generate and copy a shareable link
  const handleShare = async () => {
    const dataToShare = {
      ...callSheetData,
      success: true
    }

    const encodedData = encodeURIComponent(
      JSON.stringify(dataToShare)
    )

    const shareUrl =
      `${window.location.origin}${window.location.pathname}#sheet=${encodedData}`

    try {
      await navigator.clipboard.writeText(shareUrl)
      setShareMessage("Shareable link copied successfully!")
    } catch (error) {
      window.prompt("Copy your Call Sheet link:", shareUrl)
      setShareMessage("Copy the link shown above to share your Call Sheet.")
    }
  }

  // Print Call Sheet
  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">

          <a
            href="/"
            className="flex items-center gap-3"
            onClick={(e) => {
              if (isSharedView) return
              e.preventDefault()
              window.location.hash = ""
              window.location.reload()
            }}
          >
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

          {!isSharedView && (
            <>
              <nav className="hidden items-center gap-8 sm:flex">
                <a
                  href="#workspace"
                  className="text-sm font-medium text-slate-900"
                >
                  Workspace
                </a>

                <a
                  href="#about"
                  className="text-sm font-medium text-slate-500 transition hover:text-slate-900"
                >
                  About
                </a>
              </nav>

              <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5">
                <CheckCircle2 size={14} className="text-emerald-600" />

                <span className="text-xs font-medium text-emerald-700">
                  Saved in this browser
                </span>
              </div>
            </>
          )}

          {isSharedView && (
            <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
              Shared Call Sheet
            </span>
          )}

        </div>
      </header>

      {/* Shared read-only view */}
      {isSharedView ? (
        <main className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-16">

          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-slate-500">
              Production Details
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Shared Call Sheet
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              View the shooting schedule and cast information below.
            </p>
          </div>

          <CallSheetPreview
            data={callSheetData}
            onPrint={handlePrint}
            sharedView={true}
          />

        </main>
      ) : (

        /* Creator workspace */
        <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">

          {/* Welcome section */}
          <section id="about" className="mb-12">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-slate-500">
              Your production starts here
            </p>

            <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Every shoot deserves
              <span className="text-slate-500">
                {" "}a well-planned day.
              </span>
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

              {/* Main Details */}
              <div>
                <label htmlFor="filmName" className="mb-2 block text-sm font-medium text-slate-700">
                  Film / Project Name <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <Film size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

                  <input
                    id="filmName"
                    type="text"
                    placeholder="Enter film or project name"
                    value={filmName}
                    onChange={(e) => {
                      setFilmName(e.target.value)
                      setError("")
                      setSuccess(false)
                      setShareMessage("")
                    }}
                    className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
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
                  placeholder="Example: 1"
                  value={shootDayNumber}
                  onChange={(e) => {
                    setShootDayNumber(e.target.value)
                    setError("")
                    setSuccess(false)
                    setShareMessage("")
                  }}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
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
                    value={shootDate}
                    onChange={(e) => {
                      setShootDate(e.target.value)
                      setError("")
                      setSuccess(false)
                      setShareMessage("")
                    }}
                    className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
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
                    placeholder="Enter shooting location"
                    value={location}
                    onChange={(e) => {
                      setLocation(e.target.value)
                      setError("")
                      setSuccess(false)
                      setShareMessage("")
                    }}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 pl-10 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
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
                    onChange={(e) => {
                      setCallTime(e.target.value)
                      setError("")
                      setSuccess(false)
                      setShareMessage("")
                    }}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 pl-10 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                  />
                </div>
              </div>

              {/* Scene Management */}
              <div className="border-t border-slate-200 pt-8">

                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100">
                    <Clapperboard size={22} className="text-slate-700" />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      Scene Management
                    </h3>

                    <p className="text-sm text-slate-500">
                      Add and organise your shooting scenes.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  <div>
                    <label htmlFor="sceneNumber" className="mb-2 block text-sm font-medium text-slate-700">
                      Scene Number
                    </label>

                    <input
                      id="sceneNumber"
                      type="text"
                      placeholder="Example: 01"
                      value={sceneNumber}
                      onChange={(e) => setSceneNumber(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                    />
                  </div>

                  <div>
                    <label htmlFor="sceneTime" className="mb-2 block text-sm font-medium text-slate-700">
                      Scene Time
                    </label>

                    <input
                      id="sceneTime"
                      type="time"
                      value={sceneTime}
                      onChange={(e) => setSceneTime(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="sceneDescription" className="mb-2 block text-sm font-medium text-slate-700">
                      Scene Description
                    </label>

                    <textarea
                      id="sceneDescription"
                      rows="3"
                      placeholder="Briefly describe the scene..."
                      value={sceneDescription}
                      onChange={(e) => setSceneDescription(e.target.value)}
                      className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                    />
                  </div>

                </div>

                {sceneError && (
                  <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                    {sceneError}
                  </p>
                )}

                <div className="mt-5 flex flex-wrap gap-3">

                  <button
                    type="button"
                    onClick={handleAddScene}
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
                  >
                    {editingSceneId !== null ? (
                      <CheckCircle2 size={18} />
                    ) : (
                      <Plus size={18} />
                    )}

                    {editingSceneId !== null ? "Update Scene" : "Add Scene"}
                  </button>

                  {editingSceneId !== null && (
                    <button
                      type="button"
                      onClick={cancelSceneEdit}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      <X size={18} />
                      Cancel
                    </button>
                  )}

                </div>

                <div className="mt-8">
                  <div className="mb-4 flex items-center justify-between">
                    <h4 className="text-sm font-bold text-slate-800">
                      Added Scenes
                    </h4>

                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                      {scenes.length} {scenes.length === 1 ? "Scene" : "Scenes"}
                    </span>
                  </div>

                  {scenes.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center">
                      <Clapperboard size={26} className="mx-auto mb-2 text-slate-400" />

                      <p className="text-sm font-medium text-slate-600">
                        No scenes added yet
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        Add your first scene using the form above.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {scenes.map((scene) => (
                        <div
                          key={scene.id}
                          className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="mb-2 flex flex-wrap items-center gap-2">
                              <span className="rounded-md bg-slate-900 px-2.5 py-1 text-xs font-bold text-white">
                                Scene {scene.sceneNumber}
                              </span>

                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                                <Clock size={13} />
                                {formatCallTime(scene.time)}
                              </span>
                            </div>

                            <p className="break-words text-sm leading-relaxed text-slate-700">
                              {scene.description}
                            </p>
                          </div>

                          <div className="flex shrink-0 items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleEditScene(scene)}
                              aria-label={`Edit scene ${scene.sceneNumber}`}
                              className="rounded-lg p-2 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
                            >
                              <Pencil size={17} />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleRemoveScene(scene.id)}
                              aria-label={`Remove scene ${scene.sceneNumber}`}
                              className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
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

              {/* Cast Management */}
              <div className="border-t border-slate-200 pt-8">

                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100">
                    <Users size={22} className="text-slate-700" />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      Cast Management
                    </h3>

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
                      placeholder="Example: Arjun"
                      value={castName}
                      onChange={(e) => setCastName(e.target.value)}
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
                      placeholder="Example: Rahul"
                      value={characterName}
                      onChange={(e) => setCharacterName(e.target.value)}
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
                        onChange={(e) => setCastCallTime(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 pl-10 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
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
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
                  >
                    {editingCastId !== null ? (
                      <CheckCircle2 size={18} />
                    ) : (
                      <Plus size={18} />
                    )}

                    {editingCastId !== null ? "Update Cast Member" : "Add Cast Member"}
                  </button>

                  {editingCastId !== null && (
                    <button
                      type="button"
                      onClick={cancelCastEdit}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      <X size={18} />
                      Cancel
                    </button>
                  )}

                </div>

                <div className="mt-8">
                  <div className="mb-4 flex items-center justify-between">
                    <h4 className="text-sm font-bold text-slate-800">
                      Added Cast Members
                    </h4>

                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                      {castMembers.length} {castMembers.length === 1 ? "Member" : "Members"}
                    </span>
                  </div>

                  {castMembers.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center">
                      <Users size={26} className="mx-auto mb-2 text-slate-400" />

                      <p className="text-sm font-medium text-slate-600">
                        No cast members added yet
                      </p>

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
                              <span className="text-sm font-bold text-slate-900">
                                {member.name}
                              </span>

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
                              className="rounded-lg p-2 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
                            >
                              <Pencil size={17} />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleRemoveCast(member.id)}
                              aria-label={`Remove ${member.name}`}
                              className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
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

              {/* Error Message */}
              {error && (
                <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              {/* Create Call Sheet */}
              <div className="border-t border-slate-100 pt-6">
                <button
                  type="submit"
                  className="w-full rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 sm:w-auto"
                >
                  {success ? "Update Call Sheet" : "Create Call Sheet"}
                </button>
              </div>

            </form>

            {/* Generated Preview */}
            {success && (
              <div className="mt-8 border-t border-slate-200 pt-8">

                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-xl font-bold text-slate-900">
                    Call Sheet Preview
                  </h3>

                  <button
                    type="button"
                    onClick={handleNewCallSheet}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    <FilePlus2 size={17} />
                    Create New Call Sheet
                  </button>
                </div>

                <CallSheetPreview
                  data={callSheetData}
                  onPrint={handlePrint}
                  onShare={handleShare}
                  shareMessage={shareMessage}
                />

              </div>
            )}

          </section>

        </main>
      )}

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

      {/* Print Styles */}
      <style>{`
        @page {
          size: A4;
          margin: 15mm;
        }

        @media print {
          body {
            background: white !important;
            color: black !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          body * {
            visibility: hidden;
          }

          .print-area,
          .print-area * {
            visibility: visible;
          }

          .print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            padding: 0 !important;
            margin: 0 !important;
            border: none !important;
            border-radius: 0 !important;
            background: white !important;
            box-shadow: none !important;
            color: black !important;
          }

          .no-print {
            display: none !important;
          }

          .print-area h3,
          .print-area h4,
          .print-area p,
          .print-area td,
          .print-area th {
            color: black !important;
          }

          .print-area .rounded-full {
            background: #0f172a !important;
            color: white !important;
            border: none !important;
            padding: 6px 12px !important;
          }

          .print-area > div {
            break-inside: avoid;
          }

          .print-area table {
            width: 100%;
            border-collapse: collapse;
          }

          .print-area th,
          .print-area td {
            border-bottom: 1px solid #d1d5db;
            padding: 9px 8px;
            text-align: left;
          }

          .print-area tr {
            break-inside: avoid;
          }
        }
      `}</style>

    </div>
  )
}

export default App
