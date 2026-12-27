import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class QuiltOverlayService {
    private zCounter = 0;
    private clickSource = new Subject<{ originalEvent: Event; target: HTMLElement }>();
    private parentDragSource = new Subject<HTMLElement>();

    readonly clickObservable = this.clickSource.asObservable();
    readonly parentDragObservable = this.parentDragSource.asObservable();

    add(event: { originalEvent: Event; target: HTMLElement }): void {
        if (event) this.clickSource.next(event);
    }

    emitParentDrag(container: HTMLElement): void {
        this.parentDragSource.next(container);
    }

    getZIndex(): number {
        return ++this.zCounter;
    }

    clearZIndex(element: HTMLElement): void {
        element.style.zIndex = '';
    }
}
