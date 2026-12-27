import { Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector: 'q-input-group-extra',
    template: '<ng-content />',
    imports: [],
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'q-input-group-extra'
    }
})
export class QuiltInputGroupExtra {}
