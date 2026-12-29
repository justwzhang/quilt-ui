import { Component, computed, forwardRef, input, signal, ViewEncapsulation, booleanAttribute } from "@angular/core";
import { NG_VALUE_ACCESSOR } from "@angular/forms";
import { BaseControlAccessor } from "../../shared/base-control-accessor";
import { QuiltDatePIckerModes } from "./quilt-date-picker.types";
import { QuiltOverlay } from "../quilt-overlay/quilt-overlay.component";
import { QuiltButton } from "../quilt-button/quilt-button.component";

@Component({
    selector: 'q-date-picker',
    templateUrl: 'quilt-date-picker.component.html',
    imports: [QuiltOverlay, QuiltButton],
    encapsulation: ViewEncapsulation.None,
    providers: [{
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => QuiltDatePicker),
        multi: true
    }],
    host: {
        '[class]': 'wrapperClass()'
    }
})
export class QuiltDatePicker extends BaseControlAccessor {
    readonly mode = input<QuiltDatePIckerModes>("date");
    readonly showClear = input(false, { transform: booleanAttribute });

    readonly open = signal(false);
    readonly view = signal<'date' | 'month' | 'year'>('date');
    readonly displayMonth = signal(new Date().getMonth());
    readonly displayYear = signal(new Date().getFullYear());
    readonly yearRangeStart = signal(Math.floor(new Date().getFullYear() / 10) * 10);

    readonly $ariaInvalid = computed(() => {
        const formField = this.formField;
        return formField !== null && formField.errors().length > 0;
    });

    readonly wrapperClass = computed(() => {
        return `q-date-picker-wrapper ${this.$disabled() ? 'q-disabled' : ''} ${this.$ariaInvalid() ? 'q-invalid' : ''}`.trim();
    });

    readonly hasSelection = computed(() => {
        const value = this.modelValue();
        if (value === null || value === undefined) return false;
        const date = value instanceof Date ? value : new Date(value);
        return !isNaN(date.getTime());
    });

    readonly displayValue = computed(() => {
        const value = this.modelValue();
        if (value === null || value === undefined) return '';
        const date = value instanceof Date ? value : new Date(value);
        if (isNaN(date.getTime())) return '';

        if (this.mode() === 'month') {
            const mm = String(date.getMonth() + 1).padStart(2, '0');
            const yyyy = String(date.getFullYear());
            return `${mm}/${yyyy}`;
        }

        if (this.mode() === 'year') {
            return String(date.getFullYear());
        }

        const mm = String(date.getMonth() + 1).padStart(2, '0');
        const dd = String(date.getDate()).padStart(2, '0');
        const yyyy = String(date.getFullYear());
        return `${mm}/${dd}/${yyyy}`;
    });

    readonly monthNames = computed(() => ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']);

    readonly yearRangeRows = computed(() => {
        const start = this.yearRangeStart();
        return Array.from({ length: 5 }, (_, i) => [start + i * 2, start + i * 2 + 1]);
    });

    readonly monthName = computed(() => {
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        return months[this.displayMonth()];
    });

    readonly calendarCells = computed(() => {
        const month = this.displayMonth();
        const year = this.displayYear();
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const prevDaysInMonth = new Date(year, month, 0).getDate();

        const cells: { day: number; inCurrentMonth: boolean }[] = [];

        for (let i = firstDay; i > 0; i--) {
            cells.push({ day: prevDaysInMonth - i + 1, inCurrentMonth: false });
        }
        for (let d = 1; d <= daysInMonth; d++) {
            cells.push({ day: d, inCurrentMonth: true });
        }
        while (cells.length < 42) {
            cells.push({ day: cells.length - (firstDay + daysInMonth) + 1, inCurrentMonth: false });
        }

        return cells;
    });

    readonly calendarRows = computed(() => {
        const cells = this.calendarCells();
        const rows: { day: number; inCurrentMonth: boolean }[][] = [];
        for (let i = 0; i < cells.length; i += 7) {
            rows.push(cells.slice(i, i + 7));
        }
        return rows;
    });

    readonly selectedDay = computed(() => {
        const value = this.modelValue();
        if (value === null || value === undefined) return null;
        const date = value instanceof Date ? value : new Date(value);
        if (isNaN(date.getTime())) return null;
        if (date.getMonth() === this.displayMonth() && date.getFullYear() === this.displayYear()) {
            return date.getDate();
        }
        return null;
    });

    readonly isSelectedMonth = computed(() => {
        const value = this.modelValue();
        if (value === null || value === undefined) return false;
        const date = value instanceof Date ? value : new Date(value);
        if (isNaN(date.getTime())) return false;
        return date.getMonth() === this.displayMonth() && date.getFullYear() === this.displayYear();
    });

    readonly isSelectedYear = computed(() => {
        const value = this.modelValue();
        if (value === null || value === undefined) return false;
        const date = value instanceof Date ? value : new Date(value);
        if (isNaN(date.getTime())) return false;
        return date.getFullYear() === this.displayYear();
    });

    toggle(): void {
        if (!this.open()) {
            this.view.set(this.mode());
        }
        this.open.set(!this.open());
    }

    prevMonth(): void {
        const month = this.displayMonth();
        const year = this.displayYear();
        if (month === 0) {
            this.displayMonth.set(11);
            this.displayYear.set(year - 1);
        } else {
            this.displayMonth.set(month - 1);
        }
    }

    nextMonth(): void {
        const month = this.displayMonth();
        const year = this.displayYear();
        if (month === 11) {
            this.displayMonth.set(0);
            this.displayYear.set(year + 1);
        } else {
            this.displayMonth.set(month + 1);
        }
    }

    switchToMonth(): void {
        this.view.set('month');
    }

    switchToYear(): void {
        this.yearRangeStart.set(Math.floor(this.displayYear() / 10) * 10);
        this.view.set('year');
    }

    prevYear(): void {
        this.displayYear.set(this.displayYear() - 1);
    }

    nextYear(): void {
        this.displayYear.set(this.displayYear() + 1);
    }

    prevRange(): void {
        this.yearRangeStart.set(this.yearRangeStart() - 10);
    }

    nextRange(): void {
        this.yearRangeStart.set(this.yearRangeStart() + 10);
    }

    selectMonth(month: number): void {
        if (this.mode() === 'month') {
            const date = new Date(this.displayYear(), month, 1);
            this.modelValue.set(date);
            this.onModelChange(date);
            this.onModelTouched();
            this.open.set(false);
        } else {
            this.displayMonth.set(month);
            this.view.set('date');
        }
    }

    selectYear(year: number): void {
        if (this.mode() === 'year') {
            const date = new Date(year, 0, 1);
            this.modelValue.set(date);
            this.onModelChange(date);
            this.onModelTouched();
            this.open.set(false);
        } else {
            this.displayYear.set(year);
            this.view.set('date');
        }
    }

    selectDay(day: number): void {
        const month = this.displayMonth();
        const year = this.displayYear();
        const date = new Date(year, month, day);
        this.modelValue.set(date);
        this.onModelChange(date);
        this.onModelTouched();
        this.open.set(false);
    }

    clear(): void {
        this.modelValue.set(null);
        this.onModelChange(null);
        this.onModelTouched();
    }

    override writeControlValue(value: any, setModelValue: (value: any) => void): void {
        if (value === undefined || value === null || value === '') {
            setModelValue(null);
        } else {
            const date = value instanceof Date ? value : new Date(value);
            if (isNaN(date.getTime())) {
                setModelValue(null);
            } else {
                setModelValue(date);
                this.displayMonth.set(date.getMonth());
                this.displayYear.set(date.getFullYear());
            }
        }
    }
}