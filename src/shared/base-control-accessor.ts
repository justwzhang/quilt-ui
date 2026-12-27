import { booleanAttribute, computed, Directive, inject, Injector, input, signal } from "@angular/core";
import { ControlValueAccessor } from "@angular/forms";
import { FormField } from "@angular/forms/signals";

@Directive({standalone: true})
export abstract class BaseControlAccessor implements ControlValueAccessor{
    modelValue = signal<string | string[] | any | undefined>(undefined);
    required = input<boolean | undefined>(undefined);
    disabled = input<boolean | undefined>(undefined);
    readonly = input<boolean | undefined>(undefined);
    id = input<string | undefined>();
    name = input<string | undefined>();

    readonly injector = inject(Injector);
    _formField: FormField<any> | null = null;

    get formField(): FormField<any> | null {
        if (this._formField === null) {
            try {
                this._formField = this.injector.get(FormField, null);
            } catch {
                this._formField = null;
            }
        }
        return this._formField;
    }


    _disabled = signal<boolean>(false);

    $disabled = computed(() => this.disabled() || this._disabled() || this.readonly());
    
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