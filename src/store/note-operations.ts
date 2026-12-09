import { OperationManager } from '~/domain/OperationManager'
import { NativeBridge } from '~/services/NativeBridge'
import { atom } from 'jotai'

// services
const bridge = new NativeBridge()

// state
const lastOperationOwnerAtom = atom<string | null>(null)

// actions
const createMenuAtom = atom(
    null,
    async (_get, _set, onCreateNote: () => void) => bridge.createMenu(onCreateNote)
)
const addOperationOwnerAtom = atom(
    null,
    (_, set) => {
        const owner = OperationManager.generate()
        set(lastOperationOwnerAtom, owner)
        return owner
    }
)
const checkLastOperationOwnerAtom = atom<null, [string], boolean>(
    null,
    (get, set, operationOwner: string) => {
        const isLastOperation = get(lastOperationOwnerAtom) === operationOwner
        if (isLastOperation) set(lastOperationOwnerAtom, null)

        return isLastOperation
    }
)

export {
    addOperationOwnerAtom,
    checkLastOperationOwnerAtom,
    createMenuAtom,
}
