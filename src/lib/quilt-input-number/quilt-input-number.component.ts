import {
    Component,
    booleanAttribute,
    computed,
    forwardRef,
    input,
    numberAttribute,
    signal,
    ViewEncapsulation
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { BaseControlAccessor } from '../../shared/base-control-accessor';
import { QuiltInputNumberMode } from './quilt-input-number.types';

@Component({
    selector: 'q-input-number',
    templateUrl: './quilt-input-number.component.html',
    imports: [],
    encapsulation: ViewEncapsulation.None,
    providers: [{
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => QuiltInputNumber),
        multi: true
    }],
    host: {
        '[class]': 'wrapperClass()'
    }
})
export class QuiltInputNumber extends BaseControlAccessor {
    readonly locale = input<string | undefined>();
    readonly mode = input<QuiltInputNumberMode>('integer');
    readonly currency = input('USD');
    readonly useGrouping = input(true, { transform: booleanAttribute });
    readonly min = input<number | undefined>(undefined, { transform: numberAttribute });
    readonly max = input<number | undefined>(undefined, { transform: numberAttribute });
    readonly minFractionDigits = input(2, { transform: numberAttribute });
    readonly maxFractionDigits = input(2, { transform: numberAttribute });
    readonly showButtons = input(false, { transform: booleanAttribute });
    readonly step = input(1, { transform: numberAttribute });
    readonly placeholder = input<string | undefined>();

    readonly editingValue = signal<string | undefined>(undefined);

    readonly $ariaInvalid = computed(() => {
        const formField = this.formField;
        return formField !== null && formField.errors().length > 0;
    });

    readonly wrapperClass = computed(() => {
        return `q-input-number-wrapper ${this.$disabled() ? 'disabled' : ''} ${this.$ariaInvalid() ? 'q-invalid' : ''}`.trim();
    });

    readonly inputClass = computed(() => {
        return `q-inputtext q-input-number-input ${this.$disabled() ? 'q-disabled' : ''} ${this.$ariaInvalid() ? 'q-invalid' : ''} ${this.hasValue() ? 'q-filled' : ''}`.trim();
    });

    readonly hasValue = computed(() => {
        const value = this.modelValue();
        return typeof value === 'number'
            ? Number.isFinite(value)
            : value !== undefined && value !== null && value !== '';
    });

    readonly displayValue = computed(() => {
        const editing = this.editingValue();
        if (editing !== undefined) return editing;

        const value = this.modelValue();
        if (value === undefined || value === null || value === '' || !Number.isFinite(Number(value))) return '';

        const numberValue = Number(value);
        return Number.isFinite(numberValue) ? this.formatNumber(numberValue) : '';
    });

    readonly fractionDigits = computed(() => {
        const min = this.clampFractionDigits(this.minFractionDigits());
        const max = this.clampFractionDigits(this.maxFractionDigits());
        return {
            min: max < min ? max : min,
            max
        };
    });

    readonly inputMode = computed(() => this.mode() === 'integer' ? 'numeric' : 'decimal');

    onFocus(): void {
        const value = this.modelValue();
        this.editingValue.set(
            value === undefined || value === null || !Number.isFinite(Number(value))
                ? ''
                : String(value)
        );
    }

    onInput(event: Event): void {
        const raw = (event.target as HTMLInputElement).value;
        this.editingValue.set(raw);
        const parsed = this.parseNumber(raw);
        const value = parsed === null ? Number.NaN : this.normalizeValue(parsed);
        this.modelValue.set(value);
        this.onModelChange(value);
        this.onModelTouched();
    }

    onBlur(): void {
        const value = this.modelValue();
        const normalized = typeof value === 'number' ? this.normalizeValue(value) : value;
        this.editingValue.set(undefined);
        if (normalized !== value) {
            this.modelValue.set(normalized);
            this.onModelChange(normalized);
        }
        this.onModelTouched();
    }

    increment(): void {
        if (this.$disabled()) return;
        const current = this.numberValue();
        this.updateValue(current + this.step());
    }

    decrement(): void {
        if (this.$disabled()) return;
        const current = this.numberValue();
        this.updateValue(current - this.step());
    }

    override writeControlValue(value: any, setModelValue: (value: any) => void): void {
        if (value === undefined || value === null || value === '' || value === false) {
            setModelValue(Number.NaN);
            return;
        }

        const parsed = Number(value);
        setModelValue(Number.isFinite(parsed) ? this.normalizeValue(parsed) : Number.NaN);
    }

    private numberValue(): number {
        const rawValue = this.modelValue();
        const value = rawValue === null || rawValue === undefined ? 0 : Number(rawValue);
        return Number.isFinite(value) ? value : 0;
    }

    private updateValue(value: number): void {
        const normalized = this.normalizeValue(value);
        this.editingValue.set(undefined);
        this.modelValue.set(normalized);
        this.onModelChange(normalized);
        this.onModelTouched();
    }

    private normalizeValue(value: number): number {
        let normalized = this.mode() === 'integer' ? Math.trunc(value) : value;
        if (this.formField !== null) return normalized;

        const min = this.min();
        const max = this.max();

        if (min !== undefined && normalized < min) normalized = min;
        if (max !== undefined && normalized > max) normalized = max;

        return normalized;
    }

    private formatNumber(value: number): string {
        const options: Intl.NumberFormatOptions = {
            useGrouping: this.useGrouping()
        };

        if (this.mode() === 'integer') {
            options.maximumFractionDigits = 0;
        } else {
            options.minimumFractionDigits = this.fractionDigits().min;
            options.maximumFractionDigits = this.fractionDigits().max;
        }

        if (this.mode() === 'currency') {
            options.style = 'currency';
            options.currency = this.currency();
        }

        return new Intl.NumberFormat(this.locale(), options).format(value);
    }

    private parseNumber(text: string): number | null {
        const locale = this.locale();
        let normalized = text.trim().replace(/\s/g, '');
        const decimal = this.getDecimalCharacter(locale);
        const group = this.getGroupingCharacter(locale);
        const minus = this.getMinusCharacter(locale);

        if (group) normalized = normalized.split(group).join('');
        normalized = normalized.split(decimal).join('.');
        normalized = normalized.split(minus).join('-');

        const numerals = this.getNumeralMap(locale);
        normalized = [...normalized].map(character => numerals.get(character) ?? character).join('');
        normalized = normalized.replace(/[^\d.-]/g, '');

        if (!normalized || normalized === '-' || normalized === '.') return null;
        const parsed = Number(normalized);
        return Number.isFinite(parsed) ? parsed : null;
    }

    private getDecimalCharacter(locale?: string): string {
        const part = new Intl.NumberFormat(locale, {
            useGrouping: false,
            minimumFractionDigits: 1,
            maximumFractionDigits: 1
        }).formatToParts(1.1).find(item => item.type === 'decimal');
        return part?.value ?? '.';
    }

    private getGroupingCharacter(locale?: string): string {
        const part = new Intl.NumberFormat(locale, {
            useGrouping: true
        }).formatToParts(1000).find(item => item.type === 'group');
        return part?.value ?? '';
    }

    private getMinusCharacter(locale?: string): string {
        const part = new Intl.NumberFormat(locale, {
            useGrouping: false
        }).formatToParts(-1).find(item => item.type === 'minusSign');
        return part?.value ?? '-';
    }

    private getNumeralMap(locale?: string): Map<string, string> {
        const numerals = [...new Intl.NumberFormat(locale, {
            useGrouping: false
        }).format(9876543210)].reverse();
        return new Map(numerals.map((character, index) => [character, String(index)]));
    }

    private clampFractionDigits(value: number): number {
        if (!Number.isFinite(value)) return 2;
        return Math.max(0, Math.min(20, Math.floor(value)));
    }
}
