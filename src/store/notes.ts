import { ErrorHandler } from '~/domain/ErrorHandler'
import { Note, SerializedNote } from '~/domain/Note'
import { NativeBridge } from '~/services/native-bridge'
import { isString } from '~/utils'
import { atom } from 'jotai'

// services
const bridge = new NativeBridge()

// state
const notesAtom = atom<Note[]>([])
const deletedNoteAtom = atom<string | null>(null)

// actions
const createMenuAtom = atom(
    null,
    async (_get, _set, onCreateNote: () => void) => bridge.createMenu([
        {
            id: 'NEW_NOTE',
            text: 'Новая заметка',
            action: onCreateNote,
        }
    ])
)
const createNoteAtom = atom(
    null,
    async (_, set, onError: ErrorHandler, title: string, body: string) => {
        try {
            await bridge.createNote(title, body)
            const serializedNotes = await bridge.getNotes()
            set(notesAtom, JSON.parse(serializedNotes))
        } catch (error) {
            if (isString(error)) onError(error)
        }
    }
)
const deleteNoteAtom = atom(
    null,
    async (_, set, onError: ErrorHandler, onDeleted: (id: string) => void, deletedNoteId: string) => {
        try {
            await bridge.deleteNote(deletedNoteId)
            set(getNotesAtom, onError)
            onDeleted(deletedNoteId)
            set(deletedNoteAtom, null)
        } catch (error) {
            if (isString(error)) onError(error)
        }
    }
)
const getNotesAtom = atom(
    null,
    async (_, set, onError: ErrorHandler) => {
        try {
            const serializedNotes = await bridge.getNotes()
            const notes = JSON.parse(serializedNotes)
            set(
                notesAtom,
                notes.map((json: SerializedNote) => Note.deserializeFromJSON(json))
            )
        } catch (error) {
            if (isString(error)) onError(error)
        }
    }
)
const updateNotesAtom = atom(
    null,
    async (_, set, onError: ErrorHandler) => {
        set(getNotesAtom, onError)
    }
)

export {
    notesAtom,
    deletedNoteAtom,
    createNoteAtom,
    createMenuAtom,
    deleteNoteAtom,
    getNotesAtom,
    updateNotesAtom,
}
