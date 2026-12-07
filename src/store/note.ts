import { ErrorHandler } from '~/domain/ErrorHandler'
import { Note } from '~/domain/Note'
import { NativeBridge } from '~/services/native-bridge'
import { isString } from '~/utils'
import { atom } from 'jotai'

// types
type UpdateHandler = () => Promise<void>

// services
const bridge = new NativeBridge()

// state
const selectedNoteAtom = atom<Note | null>(null)
const titleAtom = atom<string>('')
const bodyAtom = atom<string>('')

// actions
const resetDeletedSelectionAtom = atom(null, (get, set, deletedNoteId: string) => {
    if (get(selectedNoteAtom)?.id === deletedNoteId) set(selectedNoteAtom, null)
})
const selectNoteAtom = atom(
    null,
    async (get, set, onError: ErrorHandler, onUpdate: UpdateHandler, note: Note) => {
        const selectedNote = get(selectedNoteAtom)
        if (selectedNote?.id === note?.id) return
        if (selectedNote)
            await set(updateNoteAtom, onError, onUpdate, selectedNote)
        set(selectedNoteAtom, note)
        set(titleAtom, note.title)
        set(bodyAtom, note.body)
    }
)
const resetSelectedNoteAtom = atom(
    null,
    async (get, set, onError: ErrorHandler, onUpdate: UpdateHandler) => {
        const selectedNote = get(selectedNoteAtom)
        if (selectedNote) await set(updateNoteAtom, onError, onUpdate, selectedNote)
        set(selectedNoteAtom, null)
        set(titleAtom, '')
        set(bodyAtom, '')
    }
)
const updateNoteAtom = atom(
    null,
    async (
        get,
        _,
        onError: ErrorHandler,
        onUpdate: UpdateHandler,
        selectedNote: Note
    ) => {
        const title = get(titleAtom)
        const body = get(bodyAtom)
        const noteId = selectedNote.id
        try {
            await bridge.updateNote(noteId, title, body)
            onUpdate()
        } catch (error) {
            if (isString(error)) onError(error)
        }
    }
)

export {
    bodyAtom,
    resetDeletedSelectionAtom,
    resetSelectedNoteAtom,
    selectedNoteAtom,
    selectNoteAtom,
    titleAtom,
    updateNoteAtom,
}
