import './NoteList.css'
import { Note } from '~/domain/Note'
import Button from '~/presentation/components/Button'
import { notificationAtom } from '~/store/app'
import { selectedNoteAtom, selectNoteAtom } from '~/store/note'
import { deletedNoteAtom, notesAtom, updateNotesAtom } from '~/store/notes'
import clsx from 'clsx'
import { useAtomValue, useSetAtom } from 'jotai'

const NoteList: React.FC<{ className?: string }> = ({ className }) => {
  const selectedNote = useAtomValue(selectedNoteAtom)
  const notes = useAtomValue(notesAtom)
  const handleDeleteNote = useSetAtom(deletedNoteAtom)
  const handleNoteSelect = useSetAtom(selectNoteAtom)
  const setNotification = useSetAtom(notificationAtom)
  const updateNotes = useSetAtom(updateNotesAtom)

  const handleUpdateNotes = () => updateNotes(setNotification)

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
                onClick={() => handleNoteSelect(setNotification, handleUpdateNotes, note)}>{note.title}</a>
              <Button
                icon
                className="note-list__item-delete"
                onClick={() => handleDeleteNote(id)}>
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
