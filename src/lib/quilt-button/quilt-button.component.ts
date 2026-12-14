import { NgComponentOutlet } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { FILLED_COLORS, FILLED_HOVER_COLORS, OUTLINED_COLORS, OUTLINED_HOVER_COLORS, OUTLINED_TEXT_COLORS, QuiltComponentVarients } from '../../shared/shared-styles';
import { QuiltButtonVariant } from './quilt-button.types';

@Component({
  selector: 'q-button',
  templateUrl:'./quilt-button.component.html',
  imports:[]
})
export class QuiltButton {
  readonly variant = input<QuiltButtonVariant>("default");
  readonly severity = input<QuiltComponentVarients>("secondary");
  readonly disabled = input<boolean>(false);
  readonly rounded = input<boolean>(false);

  readonly bgOutlineMap = computed(()=>{
    return this.variant() === "default"?FILLED_COLORS:OUTLINED_COLORS
  });
  readonly bgOutlineHoverMap = computed(()=>{
    return this.variant() === "default"?FILLED_HOVER_COLORS:OUTLINED_HOVER_COLORS
  });

  readonly extraClass = computed(()=>{
    const border = this.variant() === "outlined"?"border":"";
    const base = this.variant() === "text" ?"":this.bgOutlineMap()[this.severity()];
    const hover = this.disabled() ? "" : this.bgOutlineHoverMap()[this.severity()];
    const textColor = this.variant() === "default" ? "" : OUTLINED_TEXT_COLORS[this.severity()];
    const disabledClass = this.disabled()?"opacity-50":"cursor-pointer";
    const rounded = this.rounded()?"rounded-3xl":"rounded-lg"
    return `${base} ${hover} ${border} ${disabledClass} ${textColor} ${rounded}`.trim();
  })

}
