import { v4 } from 'uuid'

export class OperationManager {
    static generate() : string {
        return v4()
    }
}
