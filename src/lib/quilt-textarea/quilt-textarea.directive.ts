import {
    booleanAttribute,
    computed,
    Directive,
    ElementRef,
    forwardRef,
    inject,
    input,
    Renderer2
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { BaseControlAccessor } from '../../shared/base-control-accessor';

@Directive({
    selector: 'textarea[qTextarea]',
    providers: [{
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => QuiltTextarea),
        multi: true
    }],
    host: {
        '[class]': 'class()',
        '[id]': 'id()',
        '[name]': 'name()',
        '[required]': 'required()',
        '[attr.maxlength]': 'maxlength()',
        '[attr.minlength]': 'minlength()',
        '[rows]': 'rows()',
        '[cols]': 'cols()',
        '[wrap]': 'wrap()',
        '[autocomplete]': 'autocomplete()',
        '[spellcheck]': 'spellcheck()',
        '[aria-label]': 'ariaLabel()',
        '[aria-describedby]': 'ariaDescribedBy()',
        '[aria-invalid]': '$ariaInvalid()',
        '[aria-required]': '$ariaRequired()',
        '[aria-readonly]': '$ariaReadonly()',
        '[aria-disabled]': '$ariaDisabled()',
        '[value]': 'value() ?? modelValue() ?? ""',
        '(input)': 'onInput($event)',
        '[disabled]': '$disabled()',
        '[readonly]': 'readonly()',
        '[placeholder]': 'placeholder() ?? ""'
    }
})
export class QuiltTextarea extends BaseControlAccessor {
    readonly value = input<string | undefined>();
    readonly placeholder = input<string | undefined>();
    readonly maxlength = input<number | undefined>();
    readonly minlength = input<number | undefined>();
    readonly rows = input<number | undefined>();
    readonly cols = input<number | undefined>();
    readonly wrap = input<'hard' | 'soft' | 'off' | undefined>();
    readonly autocomplete = input<string | undefined>();
    readonly spellcheck = input<boolean | undefined>();
    readonly ariaLabel = input<string | undefined>();
    readonly ariaDescribedBy = input<string | undefined>();
    readonly autoResize = input(false, { transform: booleanAttribute });
    readonly disableResize = input(true, { transform: booleanAttribute });

    private readonly elementRef = inject(ElementRef<HTMLTextAreaElement>);
    private readonly renderer = inject(Renderer2);

    readonly $ariaInvalid = computed(() => this.formField && this.formField.errors().length > 0);
    readonly $ariaRequired = computed(() => this.required() === true);
    readonly $ariaReadonly = computed(() => this.readonly() === true);
    readonly $ariaDisabled = computed(() => this.$disabled());

    readonly class = computed(() => {
        const disabledClass = this.$disabled() ? 'q-disabled' : '';
        const invalidClass = this.$ariaInvalid() ? 'q-invalid' : '';
        const filledClass = this.hasValue() ? 'q-filled' : '';
        const resizeClass = this.autoResize() ? 'q-textarea-resizable' : '';
        const noResizeClass = this.disableResize() ? 'q-textarea-no-resize' : '';
        return `q-textarea ${disabledClass} ${invalidClass} ${filledClass} ${resizeClass} ${noResizeClass}`.trim();
    });

    readonly hasValue = computed(() => {
        const value = this.value() ?? this.modelValue();
        return value !== undefined && value !== null && String(value).length > 0;
    });

    override writeControlValue(value: any, setModelValue: (value: any) => void): void {
        setModelValue(value === undefined || value === null ? value : String(value));
        queueMicrotask(() => this.resize());
    }

    onInput(event: Event): void {
        const value = (event.target as HTMLTextAreaElement).value;
        this.onModelChange(value);
        this.onModelTouched();
        this.resize();
    }

    resize(): void {
        if (!this.autoResize()) return;

        const element = this.elementRef.nativeElement;
        this.renderer.setStyle(element, 'height', 'auto');
        this.renderer.setStyle(element, 'height', `${element.scrollHeight}px`);
        this.renderer.setStyle(element, 'overflow', 'hidden');
    }

    ngAfterViewInit(): void {
        this.resize();
    }
}
