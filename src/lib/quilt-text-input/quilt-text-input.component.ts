import { Component, forwardRef } from "@angular/core";
import { NG_VALUE_ACCESSOR } from "@angular/forms";
import { BaseControlAccessor } from "../../shared/base-control-accessor";

@Component({
    selector: 'q-text-input',
    templateUrl: 'quilt-text-input.component.html',
    imports: [],
    providers: [{ 
        provide: NG_VALUE_ACCESSOR, 
        useExisting: forwardRef(() => QuiltTextInput),
        multi: true }]
})
export class QuiltTextInput extends BaseControlAccessor {
    override writeControlValue(value: any, setModelValue: (value: any) => void): void {
        value = value ? String(value) : value;
        setModelValue(value);
    }

    onInput(event: Event): void {
        const value = (event.target as HTMLInputElement).value;
        this.onModelChange(value);
        this.onModelTouched();
    }
}