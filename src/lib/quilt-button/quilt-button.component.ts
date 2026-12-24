import { Component, computed, input, ViewEncapsulation } from '@angular/core';
import { QuiltButtonVariant } from './quilt-button.types';
import { QuiltComponentVarients } from '../../shared/shared-styles';

@Component({
  selector: 'q-button',
  templateUrl:'./quilt-button.component.html',
  imports:[],
  encapsulation: ViewEncapsulation.None,
  host:{
    '[class]':"wrapperClass()"
  }
})
export class QuiltButton {
  readonly variant = input<QuiltButtonVariant>("default");
  readonly severity = input<QuiltComponentVarients>("secondary");
  readonly disabled = input<boolean>(false);
  readonly rounded = input<boolean>(false);

  readonly wrapperClass = computed(()=>{
    return `q-button-wrapper ${this.variant()} ${this.severity()} ${this.rounded() ? "rounded" : ""}`.trim();
  })

  readonly buttonClass = computed(()=>{
    return `q-button-button ${this.variant()} ${this.severity()} ${this.disabled() ? "disabled" : ""} ${this.rounded() ? "rounded" : ""}`.trim();
  })

}
