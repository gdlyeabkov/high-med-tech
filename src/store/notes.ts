import { ErrorHandler } from '~/domain/ErrorHandler'
import { Note } from '~/domain/Note'
import { NativeBridge } from '~/services/NativeBridge'
import { isString } from '~/utils'
import { atom } from 'jotai'

// services
const bridge = new NativeBridge()

// state
const notesAtom = atom<Note[]>([])
const deletedNoteAtom = atom<Note | null>(null)

// types
type BeforeHandler = () => string
type CompleteHandler = (onError: ErrorHandler, operationOwner: string) => void

// actions
const createNoteAtom = atom(
    null,
    async (
        get,
        set,
        onError: ErrorHandler,
        onBeforeCreate: BeforeHandler,
        onComplete: CompleteHandler,
        title: string,
        body: string
    ) => {
        const id: string = Note.generateId()
        const operationOwner = onBeforeCreate()
        set(notesAtom, get(notesAtom).concat(new Note(id, title, body, Date.now())))
        try {
            await bridge.createNote(id, title, body)
        } catch (error) {
            if (isString(error)) onError(error)
            set(notesAtom, get(notesAtom).filter((note: Note) => note.id !== id))
        } finally {
            onComplete(onError, operationOwner)
        }
    }
)
const deleteNoteAtom = atom(
    null,
    async (
        get,
        set,
        onError: ErrorHandler,
        onBeforeDelete: BeforeHandler,
        onDeleted: (id: string) => void,
        onComplete: CompleteHandler,
        deletedNote: Note
    ) => {
        const deletedNoteId = deletedNote.id
        const operationOwner = onBeforeDelete()
        const notes = get(notesAtom)
        const index = notes.findIndex((note: Note) => note.id === deletedNoteId)
        set(notesAtom, notes.filter((note: Note) => note.id !== deletedNoteId))
        try {
            await bridge.deleteNote(deletedNoteId)
            onDeleted(deletedNoteId)
            set(deletedNoteAtom, null)
        } catch (error) {
            if (isString(error)) onError(error)
            set(notesAtom, get(notesAtom).splice(index, 0, deletedNote))
        } finally {
            onComplete(onError, operationOwner)
        }
    }
)
const getNotesAtom = atom(
    null,
    async (
        _,
        set,
        onError: ErrorHandler,
        onBeforeUpdate: () => boolean = () => true
    ) => {
        try {
            const serializedNotes = await bridge.getNotes()
            const allowedToUpdate = onBeforeUpdate()
            if (!allowedToUpdate) return
            const notes = serializedNotes
            set(notesAtom, notes.map(Note.deserializeFromJSON))
        } catch (error) {
            if (isString(error)) onError(error)
        }
    }
)

export {
    notesAtom,
    deletedNoteAtom,
    createNoteAtom,
    deleteNoteAtom,
    getNotesAtom,
}
