import './NotePage.css'
import { notesTitle } from '~/messages'
import CreateNoteDialog from '~/presentation/views/notes/CreateNoteDialog'
import { CreateNoteDialogRef } from '~/presentation/views/notes/CreateNoteDialog/CreateNoteDialog'
import DeleteNoteDialog from '~/presentation/views/notes/DeleteNoteDialog'
import { DeleteNoteDialogRef } from '~/presentation/views/notes/DeleteNoteDialog/DeleteNoteDialog'
import NotePageContent from '~/presentation/views/notes/NotePageContent'
import Toolbar from '~/presentation/components/Toolbar'
import { notificationAtom } from '~/store/app'
import { resetDeletedSelectionAtom, resetSelectedNoteAtom, selectedNoteAtom } from '~/store/note'
import {
  createMenuAtom,
  createNoteAtom,
  deletedNoteAtom,
  deleteNoteAtom,
  getNotesAtom,
  updateNotesAtom,
} from '~/store/notes'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { useEffect, useRef } from 'react'

const NotePage: React.FC = () => {
  const createNoteDialog = useRef<CreateNoteDialogRef>(null)
  const deleteNoteDialog = useRef<DeleteNoteDialogRef>(null)
  
  const [deletedNote, setDeletedNote] = useAtom(deletedNoteAtom)
  const selectedNote = useAtomValue(selectedNoteAtom)
  const createMenu = useSetAtom(createMenuAtom)
  const createNote = useSetAtom(createNoteAtom)
  const deleteNote = useSetAtom(deleteNoteAtom)
  const getNotes = useSetAtom(getNotesAtom)
  const resetDeletedSelection = useSetAtom(resetDeletedSelectionAtom)
  const resetSelectedNote = useSetAtom(resetSelectedNoteAtom)
  const setNotification = useSetAtom(notificationAtom)
  const updateNotes = useSetAtom(updateNotesAtom)
  
  useEffect(() => {
    getNotes(setNotification)
  }, [])
  useEffect(() => {
    if (createNoteDialog.current) createMenu(createNoteDialog.current.show)
  }, [createNoteDialog.current])
  useEffect(() => {
    if (deletedNote) deleteNoteDialog.current?.show()
  }, [deletedNote])

  const handleConfirmDeleteNote = (id: string) => deleteNote(setNotification, resetDeletedSelection, id)
  const disposeDeleteDialog = () => setDeletedNote(null)
  const handleCreateNote = (title: string, body: string) =>
    createNote(setNotification, title, body)
  const handleResetSelectedNote = () => resetSelectedNote(setNotification, handleUpdateNotes)
  const handleUpdateNotes = () => updateNotes(setNotification)
  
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
