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
        '[class]': 'wrapperClass()',
        'ngSkipHydration': ''
    }
})
export class QuiltSelect extends BaseControlAccessor {
    readonly options = input<QuiltSelectOption[]>([]);
    readonly placeholder = input<string | undefined>();
    readonly filtered = input<boolean | undefined>();
    readonly filterBy = input<string | undefined>();
    readonly showClear = input<boolean | undefined>();
    readonly multiple = input(false);
    readonly chips = input(false);
    @ContentChild('item') itemTemplate: TemplateRef<any> | undefined;
    @ContentChild('selectedItem') selectedItemTemplate: TemplateRef<any> | undefined;
    @ContentChild('chip') chipTemplate: TemplateRef<any> | undefined;

    readonly open = signal(false);
    readonly filterText = signal('');

    readonly displayValue = computed(() => {
        if (this.multiple()) {
            const selected = this.selectedOptions();
            if (!selected.length) return this.placeholder() ?? '';
            const more = selected.length - 1;
            return more > 0 ? `${selected[0].label} (+${more} more)` : selected[0].label;
        }
        const selected = this.options().find(o => o.value === this.modelValue());
        return selected?.label ?? this.placeholder() ?? '';
    });

    readonly selectedValues = computed(() => {
        if (!this.multiple() || !Array.isArray(this.modelValue())) return [];
        return this.modelValue() as string[];
    });

    readonly selectedOptions = computed(() => {
        const options = this.options();
        return this.selectedValues()
            .map(value => options.find(option => option.value === value))
            .filter((option): option is QuiltSelectOption => option !== undefined);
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

    readonly hasSelection = computed(() => {
        if (this.multiple()) return this.selectedValues().length > 0;
        return this.modelValue() !== undefined && this.modelValue() !== null;
    });

    readonly $ariaInvalid = computed(() => {
        const ff = this.formField;
        return ff && ff.state().dirty() && ff.errors().length > 0;
    });

    readonly wrapperClass = computed(() => {
        return `q-select-wrapper ${this.$disabled() ? 'disabled' : ''} ${this.$ariaInvalid() ? 'q-invalid' : ''} ${this.hasSelection() ? 'q-selected' : ''}`.trim();
    });

    toggle(): void {
        if (this.$disabled()) return;
        this.open.update(o => !o);
        if (!this.open()) this.filterText.set('');
    }

    select(option: QuiltSelectOption): void {
        if (this.multiple()) {
            const values = this.selectedValues();
            const next = values.includes(option.value)
                ? values.filter(value => value !== option.value)
                : [...values, option.value];
            this.modelValue.set(next);
            this.onModelChange(next);
            this.onModelTouched();
            return;
        }

        this.modelValue.set(option.value);
        this.open.set(false);
        this.filterText.set('');
        this.onModelChange(option.value);
        this.onModelTouched();
    }

    clear(event?: Event): void {
        event?.stopPropagation();
        const value = this.multiple() ? [] : undefined;
        this.modelValue.set(value);
        this.filterText.set('');
        this.onModelChange(value);
        this.onModelTouched();
    }

    isSelected(option: QuiltSelectOption): boolean {
        if (this.multiple()) return this.selectedValues().includes(option.value);
        return option.value === this.modelValue();
    }

    selectedOption(option: QuiltSelectOption): QuiltSelectOption | undefined {
        return this.isSelected(option) ? option : undefined;
    }

    removeChip(option: QuiltSelectOption, event: Event): void {
        event.stopPropagation();
        const next = this.selectedValues().filter(value => value !== option.value);
        this.modelValue.set(next);
        this.onModelChange(next);
        this.onModelTouched();
    }

    onFilterInput(event: Event): void {
        this.filterText.set((event.target as HTMLInputElement).value);
    }

    override writeControlValue(value: any, setModelValue: (value: any) => void): void {
        if (this.multiple()) {
            setModelValue(Array.isArray(value) ? value.map(String) : []);
            return;
        }
        value = value ? String(value) : value;
        setModelValue(value);
    }
}