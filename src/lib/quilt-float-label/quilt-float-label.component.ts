import { Component, computed, input, ViewEncapsulation } from '@angular/core';
import { QuiltFloatLabelVariant } from './quilt-float-label.types';

@Component({
    selector: 'q-float-label',
    templateUrl: './quilt-float-label.component.html',
    imports: [],
    encapsulation: ViewEncapsulation.None,
    host: {
        '[class]': 'wrapperClass()'
    }
})
export class QuiltFloatLabel {
    readonly variant = input<QuiltFloatLabelVariant>('over');

    readonly wrapperClass = computed(() => {
        return `q-float-label q-float-label-${this.variant()}`;
    });
}
