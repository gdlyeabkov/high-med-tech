import { ErrorHandler } from '~/domain/ErrorHandler'
import { Note } from '~/domain/Note'
import { NativeBridge } from '~/services/NativeBridge'
import { isString } from '~/utils'
import { atom } from 'jotai'

// types
type BeforeUpdateHandler = () => string
type CompleteHandler = (operationOwner: string) => void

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
    async (
        get,
        set,
        onError: ErrorHandler,
        onBeforeUpdate: BeforeUpdateHandler,
        onComplete: CompleteHandler,
        note: Note
    ) => {
        const selectedNote = get(selectedNoteAtom)
        if (selectedNote?.id === note?.id) return
        if (selectedNote)
            set(updateNoteAtom, onError, onBeforeUpdate, onComplete, selectedNote)
        set(selectedNoteAtom, note)
        set(titleAtom, note.title)
        set(bodyAtom, note.body)
    }
)
const resetSelectedNoteAtom = atom(
    null,
    async (
        get,
        set,
        onError: ErrorHandler,
        onBeforeUpdate: BeforeUpdateHandler,
        onComplete: CompleteHandler
    ) => {
        const selectedNote = get(selectedNoteAtom)
        if (selectedNote)
            set(updateNoteAtom, onError, onBeforeUpdate, onComplete, selectedNote)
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
        onBeforeUpdate: BeforeUpdateHandler,
        onComplete: CompleteHandler,
        selectedNote: Note
    ) => {
        const noteId = selectedNote.id
        const title = get(titleAtom)
        const body = get(bodyAtom)
        const operationOwner = onBeforeUpdate()
        try {
            await bridge.updateNote(noteId, title, body)
        } catch (error) {
            if (isString(error)) onError(error)
        } finally {
            onComplete(operationOwner)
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
