import { Observable } from "rxjs";

export interface Icandeactivate{
    candeactivate:()=> boolean| Observable<boolean> |Promise<boolean>
}