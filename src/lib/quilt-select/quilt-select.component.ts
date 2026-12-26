import { Component, computed, input, forwardRef, ViewEncapsulation, signal } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { QuiltSelectOption } from './quilt-select.types';
import { BaseControlAccessor } from '../../shared/base-control-accessor';
import { QuiltOverlay } from '../quilt-overlay/quilt-overlay.component';

@Component({
    selector: 'q-select',
    templateUrl: './quilt-select.component.html',
    imports: [QuiltOverlay],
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
export class QuiltSelect extends BaseControlAccessor {
    readonly options = input<QuiltSelectOption[]>([]);
    readonly placeholder = input<string | undefined>();

    readonly open = signal(false);

    readonly displayValue = computed(() => {
        const selected = this.options().find(o => o.value === this.modelValue());
        return selected?.label ?? this.placeholder() ?? '';
    });

    readonly $ariaInvalid = computed(() => {
        const ff = this.formField;
        return ff && ff.state().dirty() && ff.errors().length > 0;
    });

    readonly wrapperClass = computed(() => {
        return `q-select-wrapper ${this.$disabled() ? 'disabled' : ''} ${this.$ariaInvalid() ? 'q-invalid' : ''}`.trim();
    });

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

    override writeControlValue(value: any, setModelValue: (value: any) => void): void {
        value = value ? String(value) : value;
        setModelValue(value);
    }
}