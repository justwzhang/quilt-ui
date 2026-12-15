import { booleanAttribute, computed, Directive, input, signal } from "@angular/core";
import { ControlValueAccessor } from "@angular/forms";

@Directive({standalone: true})
export abstract class BaseControlAccessor implements ControlValueAccessor{
    modelValue = signal<string | string[] | any | undefined>(undefined);
    required = input(undefined, { transform: booleanAttribute });
    disabled = input(undefined, { transform: booleanAttribute });
    name = input<string | undefined>();

    _disabled = signal<boolean>(false);

    $disabled = computed(() => this.disabled() || this._disabled());
    
    onModelChange: Function = () => {};

    onModelTouched: Function = () => {};

    writeDisabledState(value: boolean) {
        this._disabled.set(value);
    }
    writeModelValue(value: any) {
        this.modelValue.set(value);
    }
    /**
     * Method needs to be implemented in a derived class
     * @param value 
     * @param setModelValue 
     */
    abstract writeControlValue(value: any, setModelValue?: (value: any) => void): void;

    /** Control Value Accessor Functions */
    writeValue(value: any) {
        this.writeControlValue(value, this.writeModelValue.bind(this));
    }

    registerOnChange(fn: Function) {
        this.onModelChange = fn;
    }

    registerOnTouched(fn: Function) {
        this.onModelTouched = fn;
    }

    setDisabledState(val: boolean) {
        this.writeDisabledState(val);
    }
    
}