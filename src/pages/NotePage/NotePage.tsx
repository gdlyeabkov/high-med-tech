import './NotePage.css'
import { notesTitle } from '~/messages'
import CreateNoteDialog from '~/presentation/views/notes/CreateNoteDialog'
import { CreateNoteDialogRef } from '~/presentation/views/notes/CreateNoteDialog/CreateNoteDialog'
import DeleteNoteDialog from '~/presentation/views/notes/DeleteNoteDialog'
import { DeleteNoteDialogRef } from '~/presentation/views/notes/DeleteNoteDialog/DeleteNoteDialog'
import NotePageContent from '~/presentation/views/notes/NotePageContent'
import Toolbar from '~/presentation/components/Toolbar'
import { notificationAtom } from '~/store/app'
import { bodyAtom, resetDeletedSelectionAtom, resetSelectedNoteAtom, selectedNoteAtom, titleAtom } from '~/store/note'
import {
  createNoteAtom,
  deletedNoteAtom,
  deleteNoteAtom,
  getNotesAtom,
  notesAtom,
} from '~/store/notes'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { useEffect, useRef } from 'react'
import { Note } from '~/domain/Note'
import { addOperationOwnerAtom, checkLastOperationOwnerAtom, createMenuAtom } from '~/store/note-operations'

const NotePage: React.FC = () => {
  const createNoteDialog = useRef<CreateNoteDialogRef>(null)
  const deleteNoteDialog = useRef<DeleteNoteDialogRef>(null)
  
  const [deletedNote, setDeletedNote] = useAtom(deletedNoteAtom)
  const selectedNote = useAtomValue(selectedNoteAtom)
  const title = useAtomValue(titleAtom)
  const body = useAtomValue(bodyAtom)
  const addOperationOwner = useSetAtom(addOperationOwnerAtom)
  const checkLastOperationOwner = useSetAtom(checkLastOperationOwnerAtom)
  const createMenu = useSetAtom(createMenuAtom)
  const createNote = useSetAtom(createNoteAtom)
  const deleteNote = useSetAtom(deleteNoteAtom)
  const getNotes = useSetAtom(getNotesAtom)
  const resetDeletedSelection = useSetAtom(resetDeletedSelectionAtom)
  const resetSelectedNote = useSetAtom(resetSelectedNoteAtom)
  const setNotification = useSetAtom(notificationAtom)
  const setNotes = useSetAtom(notesAtom)

  useEffect(() => {
    getNotes(setNotification)
  }, [])
  useEffect(() => {
    if (createNoteDialog.current) createMenu(createNoteDialog.current.show)
  }, [createNoteDialog.current])
  useEffect(() => {
    if (deletedNote) deleteNoteDialog.current?.show()
  }, [deletedNote])

  const handleConfirmDeleteNote = (note: Note) =>
    deleteNote(
      setNotification,
      addOperationOwner,
      resetDeletedSelection,
      (onError, operationOwner) =>
        getNotes(onError, () => checkLastOperationOwner(operationOwner)),
      note
    )
  const disposeDeleteDialog = () => setDeletedNote(null)
  const handleCreateNote = (title: string, body: string) =>
    createNote(
      setNotification,
      addOperationOwner,
      (onError, operationOwner) =>
        getNotes(onError, () => checkLastOperationOwner(operationOwner)),
      title,
      body
    )
  const handleResetSelectedNote = () =>
    resetSelectedNote(
      setNotification,
      () => {
        if (selectedNote)
          setNotes(notes => {
            const updatedNotes = [...notes]
            const index = updatedNotes.findIndex(note => note.id === selectedNote.id)
            const updatedNote = new Note(selectedNote.id, title, body, Date.now())
            updatedNotes.splice(index, 1, updatedNote)
            return updatedNotes
          })
        return addOperationOwner()
      },
      (operationOwner: string) =>
        getNotes(setNotification, () => checkLastOperationOwner(operationOwner))
    )
  
  return (
    <div className="note-page">
      <Toolbar
        title={notesTitle}
        handleBack={selectedNote ? handleResetSelectedNote : undefined} />
      <NotePageContent />
      {
        deletedNote &&
        <DeleteNoteDialog
          ref={deleteNoteDialog}
          onConfirm={() => handleConfirmDeleteNote(deletedNote)}
          onCancel={disposeDeleteDialog} />
      }
      <CreateNoteDialog ref={createNoteDialog} onCreateNote={handleCreateNote} />
    </div>
  )
}

export default NotePage
