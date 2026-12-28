import { Directive, computed, forwardRef, input } from "@angular/core";
import { NG_VALUE_ACCESSOR } from "@angular/forms";
import { FormField } from "@angular/forms/signals";
import { BaseControlAccessor } from "../../shared/base-control-accessor";

@Directive({
    selector: 'input[qTextInput]',
    providers: [{
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => QuiltTextInput),
        multi: true
    }],
    host: {
        '[class]': 'class()',
        '[id]': 'id()',
        '[name]': 'name()',
        '[required]': 'required()',
        '[attr.maxlength]': 'maxlength()',
        '[attr.minlength]': 'minlength()',
        '[pattern]': 'patternAttribute()',
        '[autocomplete]': 'autocomplete()',
        '[spellcheck]': 'spellcheck()',
        '[attr.inputmode]': 'inputmode()',
        '[autocapitalize]': 'autocapitalize()',
        '[title]': 'title()',
        '[aria-label]': 'ariaLabel()',
        '[aria-describedby]': 'ariaDescribedBy()',
        '[aria-invalid]': '$ariaInvalid()',
        '[aria-required]': '$ariaRequired()',
        '[aria-readonly]': '$ariaReadonly()',
        '[aria-disabled]': '$ariaDisabled()',
        '[value]': 'value() ?? modelValue() ?? ""',
        '(input)': 'onInput($event)',
        '[disabled]': '$disabled()',
        '[placeholder]': 'placeholder() ?? ""'
    }
})
export class QuiltTextInput extends BaseControlAccessor {

    readonly temp = input("")

    readonly value = input<string | undefined>();
    readonly placeholder = input<string | undefined>();
    readonly maxlength = input<number | undefined>();
    readonly minlength = input<number | undefined>();
    readonly pattern = input<string | readonly RegExp[] | undefined>();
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

    readonly patternAttribute = computed(() => {
        const pattern = this.pattern();
        if (pattern === undefined) return '';
        if (typeof pattern === 'string') return pattern;
        return `(?:${pattern.map(regex => regex.source).join('|')})`;
    });

    readonly class = computed(()=>{
        const disabledClass = this.$disabled() ? "q-disabled" : "";
        const invalidClass = this.formField && this.formField.errors().length > 0 ? "q-invalid" :"";
        const value = this.value() ?? this.modelValue();
        const filledClass = value !== undefined && value !== null && String(value).length > 0 ? "q-filled" : "";
        return `q-inputtext ${disabledClass} ${invalidClass} ${filledClass}`.trim();;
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