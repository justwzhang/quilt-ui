import { Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector: 'q-input-group',
    template: '<ng-content />',
    imports: [],
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'q-input-group'
    }
})
export class QuiltInputGroup {}
