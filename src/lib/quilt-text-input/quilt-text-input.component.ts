import { Component, computed, forwardRef, inject, Injector, input, ViewEncapsulation } from "@angular/core";
import { NG_VALUE_ACCESSOR } from "@angular/forms";
import { FormField } from "@angular/forms/signals";
import { BaseControlAccessor } from "../../shared/base-control-accessor";

@Component({
    selector: 'q-text-input',
    templateUrl: 'quilt-text-input.component.html',
    imports: [],
    providers: [{ 
        provide: NG_VALUE_ACCESSOR, 
        useExisting: forwardRef(() => QuiltTextInput),
        multi: true }],
    encapsulation: ViewEncapsulation.None,
    styles: [`
        @layer quilt-ui {
            :where(q-text-input) {
                display: block;
                width: 15rem;
            }
            q-text-input input {
                width: 100%;
            }
        }
        q-text-input input.border-red-500 {
            border-color: rgb(220, 38, 38);
        }
    `]
})
export class QuiltTextInput extends BaseControlAccessor {
    readonly placeholder = input<string | undefined>();
    readonly maxlength = input<number | undefined>();
    readonly minlength = input<number | undefined>();
    readonly pattern = input<string | undefined>();
    readonly autocomplete = input<string | undefined>();
    readonly spellcheck = input<boolean | undefined>();
    readonly inputmode = input<string | undefined>();
    readonly autocapitalize = input<string | undefined>();
    readonly title = input<string | undefined>();
    readonly ariaLabel = input<string | undefined>();
    readonly ariaDescribedBy = input<string | undefined>();

    readonly $ariaInvalid = computed(() => this.formField && this.formField.errors().length > 0);
    readonly $ariaRequired = computed(() => this.required() === true);
    readonly $ariaReadonly = computed(() => this.readonly() === true);
    readonly $ariaDisabled = computed(() => this.$disabled());

    readonly extraClass = computed(()=>{
        const disabledClass = this.$disabled() ? "bg-gray-200" : "";
        const invalidClass = this.formField && this.formField.errors().length > 0 ? "border-red-500" :"";
        return `${disabledClass} ${invalidClass}`.trim();
    })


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