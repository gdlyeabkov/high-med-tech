import './NoteList.css'
import { Note } from '~/domain/Note'
import Button from '~/presentation/components/Button'
import { notificationAtom } from '~/store/app'
import { bodyAtom, selectedNoteAtom, selectNoteAtom, titleAtom } from '~/store/note'
import { addOperationOwnerAtom, checkLastOperationOwnerAtom } from '~/store/note-operations'
import { deletedNoteAtom, notesAtom, getNotesAtom } from '~/store/notes'
import clsx from 'clsx'
import { useAtomValue, useSetAtom } from 'jotai'

const NoteList: React.FC<{ className?: string }> = ({ className }) => {
  const selectedNote = useAtomValue(selectedNoteAtom)
  const notes = useAtomValue(notesAtom)
  const title = useAtomValue(titleAtom)
  const body = useAtomValue(bodyAtom)
  const addOperationOwner = useSetAtom(addOperationOwnerAtom)
  const handleDeleteNote = useSetAtom(deletedNoteAtom)
  const selectNote = useSetAtom(selectNoteAtom)
  const setNotification = useSetAtom(notificationAtom)
  const getNotes = useSetAtom(getNotesAtom)
  const checkLastOperationOwner = useSetAtom(checkLastOperationOwnerAtom)
  const setNotes = useSetAtom(notesAtom)
  
  const handleUpdateNotes = (operationOwner: string) =>
    getNotes(setNotification, () => checkLastOperationOwner(operationOwner))
  const handleNoteSelect = (note: Note) =>
    selectNote(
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
      handleUpdateNotes,
      note
    )

  if (!notes.length) return (
    <span className={clsx('note-list _empty', className)}>
      Выберите заметку и начните ее редактирование
    </span>
  )

  return (
    <ul className={clsx('note-list', className)}>
      {
        notes.map((note: Note) => {
          const id = note.id
          return (
            <li
              key={id}
              className={clsx('note-list__item', selectedNote?.id === id && '_active')}>
              <a
                className="note-list__item-link"
                href="#"
                onClick={() => handleNoteSelect(note)}>{note.title}</a>
              <Button
                icon
                className="note-list__item-delete"
                onClick={() => handleDeleteNote(note)}>
                <img
                  width="16px"
                  height="16px"
                  src="/src/assets/delete.svg"
                  alt="Удалить" />
              </Button>
            </li>
          )
        })
      }
    </ul>
  )
}

export default NoteList
