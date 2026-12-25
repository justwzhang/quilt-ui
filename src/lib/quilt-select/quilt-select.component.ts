import { Component, computed, input, forwardRef, ViewEncapsulation, OnInit, OnDestroy, inject, ElementRef, signal } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { FormField } from '@angular/forms/signals';
import { QuiltSelectOption } from './quilt-select.types';
import { BaseControlAccessor } from '../../shared/base-control-accessor';

@Component({
    selector: 'q-select',
    templateUrl: './quilt-select.component.html',
    imports: [],
    encapsulation: ViewEncapsulation.None,
    providers: [{
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => QuiltSelect),
        multi: true
    }],
    host: {
        '[class]': 'wrapperClass()'
    }
})
export class QuiltSelect extends BaseControlAccessor implements OnInit, OnDestroy {
    readonly options = input<QuiltSelectOption[]>([]);
    readonly placeholder = input<string | undefined>();

    readonly open = signal(false);

    private host = inject(ElementRef);

    readonly displayValue = computed(() => {
        const selected = this.options().find(o => o.value === this.modelValue());
        return selected?.label ?? this.placeholder() ?? '';
    });

    readonly $ariaInvalid = computed(() => {
        const ff = this.formField;
        return ff && ff.state().dirty() && ff.errors().length > 0;
    });

    readonly wrapperClass = computed(() => {
        return `q-select-wrapper overlay ${this.$disabled() ? 'disabled' : ''} ${this.open() ? 'open' : ''} ${this.$ariaInvalid() ? 'q-invalid' : ''}`.trim();
    });

    readonly menuClass = computed(() => {
        return `q-select-menu overlay`;
    });

    private onDocumentClick = (e: Event) => {
        if (this.open() && !this.host.nativeElement.contains(e.target)) {
            this.close();
        }
    };

    ngOnInit(): void {
        if (typeof window !== 'undefined') {
            document.addEventListener('click', this.onDocumentClick);
        }
    }

    toggle(): void {
        if (this.$disabled()) return;
        this.open.update(o => !o);
    }

    select(option: QuiltSelectOption): void {
        this.modelValue.set(option.value);
        this.open.set(false);
        this.onModelChange(option.value);
        this.onModelTouched();
    }

    close(): void {
        this.open.set(false);
    }

    override writeControlValue(value: any, setModelValue: (value: any) => void): void {
        value = value ? String(value) : value;
        setModelValue(value);
    }

    ngOnDestroy(): void {
        if (typeof window !== 'undefined') {
            document.removeEventListener('click', this.onDocumentClick);
        }
        this.close();
    }
}