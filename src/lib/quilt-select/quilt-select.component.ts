import { Component, computed, input, forwardRef, ViewEncapsulation, signal, ContentChild, TemplateRef } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { NgTemplateOutlet } from '@angular/common';
import { QuiltSelectOption } from './quilt-select.types';
import { BaseControlAccessor } from '../../shared/base-control-accessor';
import { QuiltOverlay } from '../quilt-overlay/quilt-overlay.component';
import { QuiltTextInput } from '../quilt-text-input/quilt-text-input.directive';

@Component({
    selector: 'q-select',
    templateUrl: './quilt-select.component.html',
    imports: [QuiltOverlay, NgTemplateOutlet, QuiltTextInput],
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
    readonly filtered = input<boolean | undefined>();
    readonly filterBy = input<string | undefined>();
    readonly showClear = input<boolean | undefined>();
    @ContentChild('item') itemTemplate: TemplateRef<any> | undefined;
    @ContentChild('selectedItem') selectedItemTemplate: TemplateRef<any> | undefined;

    readonly open = signal(false);
    readonly filterText = signal('');

    readonly displayValue = computed(() => {
        const selected = this.options().find(o => o.value === this.modelValue());
        return selected?.label ?? this.placeholder() ?? '';
    });

    readonly filteredOptions = computed(() => {
        const opts = this.options();
        const text = this.filterText();
        if (!text) return opts;
        const field = this.filterBy() ?? 'label';
        return opts.filter(o => {
            const val = (o as unknown as Record<string, unknown>)[field] ?? o.label;
            return String(val).toLowerCase().includes(text.toLowerCase());
        });
    });

    readonly hasSelection = computed(() => this.modelValue() !== undefined && this.modelValue() !== null);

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
        if (!this.open()) this.filterText.set('');
    }

    select(option: QuiltSelectOption): void {
        this.modelValue.set(option.value);
        this.open.set(false);
        this.filterText.set('');
        this.onModelChange(option.value);
        this.onModelTouched();
    }

    clear(): void {
        this.modelValue.set(undefined);
        this.filterText.set('');
        this.onModelChange(undefined);
        this.onModelTouched();
    }

    onFilterInput(event: Event): void {
        this.filterText.set((event.target as HTMLInputElement).value);
    }

    override writeControlValue(value: any, setModelValue: (value: any) => void): void {
        value = value ? String(value) : value;
        setModelValue(value);
    }
}