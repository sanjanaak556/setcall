import { useState } from "react"
import { CheckCircle2, Clapperboard, Clock, Pencil, Plus, Trash2, X } from "lucide-react"
import { formatCallTime } from "../utils/callSheet"

function SceneManager({ scenes, setScenes }) {
  const [sceneNumber, setSceneNumber] = useState("")
  const [sceneDescription, setSceneDescription] = useState("")
  const [sceneTime, setSceneTime] = useState("")
  const [sceneError, setSceneError] = useState("")
  const [editingSceneId, setEditingSceneId] = useState(null)

  const clearDraft = () => {
    setSceneNumber("")
    setSceneDescription("")
    setSceneTime("")
    setEditingSceneId(null)
    setSceneError("")
  }

  const handleAddScene = () => {
    setSceneError("")

    if (!sceneNumber.trim() || !sceneDescription.trim() || !sceneTime) {
      setSceneError("Please fill in all scene details.")
      return
    }

    const duplicateScene = scenes.some(
      (scene) =>
        scene.id !== editingSceneId &&
        scene.sceneNumber.toLowerCase() === sceneNumber.trim().toLowerCase()
    )

    if (duplicateScene) {
      setSceneError("This scene number already exists.")
      return
    }

    if (editingSceneId !== null) {
      setScenes((previous) =>
        previous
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
      setScenes((previous) =>
        [
          ...previous,
          {
            id: Date.now(),
            sceneNumber: sceneNumber.trim(),
            description: sceneDescription.trim(),
            time: sceneTime
          }
        ].sort((a, b) => a.time.localeCompare(b.time))
      )
    }

    clearDraft()
  }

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

  const handleRemoveScene = (id) => {
    setScenes((previous) => previous.filter((scene) => scene.id !== id))
    if (editingSceneId === id) clearDraft()
  }

  return (
    <div className="border-t border-slate-200 pt-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100">
          <Clapperboard size={22} className="text-slate-700" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900">Scene Management</h3>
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
            value={sceneNumber}
            onChange={(event) => setSceneNumber(event.target.value)}
            placeholder="Example: 01"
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
            onChange={(event) => setSceneTime(event.target.value)}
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
            value={sceneDescription}
            onChange={(event) => setSceneDescription(event.target.value)}
            placeholder="Briefly describe the scene..."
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
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700"
        >
          {editingSceneId !== null ? <CheckCircle2 size={18} /> : <Plus size={18} />}
          {editingSceneId !== null ? "Update Scene" : "Add Scene"}
        </button>
        {editingSceneId !== null && (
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
          <h4 className="text-sm font-bold text-slate-800">Added Scenes</h4>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            {scenes.length} {scenes.length === 1 ? "Scene" : "Scenes"}
          </span>
        </div>
        {scenes.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center">
            <Clapperboard size={26} className="mx-auto mb-2 text-slate-400" />
            <p className="text-sm font-medium text-slate-600">No scenes added yet</p>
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
                    className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                  >
                    <Pencil size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemoveScene(scene.id)}
                    aria-label={`Remove scene ${scene.sceneNumber}`}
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

export default SceneManager
