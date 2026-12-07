import { atom } from 'jotai'

const notificationAtom = atom<string | null>(null)

export { notificationAtom }
