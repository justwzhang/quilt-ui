import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { form, FormField, required } from '@angular/forms/signals';
import { QuiltDatePicker } from './quilt-date-picker.component';

@Component({
    imports: [QuiltDatePicker],
    template: `
        <q-date-picker
            [mode]="mode()"
            [showClear]="showClear()"
            [disabled]="disabled()"
        ></q-date-picker>
    `,
})
class TestHost {
    readonly mode = signal<'date' | 'month' | 'year'>('date');
    readonly showClear = signal(false);
    readonly disabled = signal(false);
}

@Component({
    selector: 'signal-form-host',
    imports: [QuiltDatePicker, FormField],
    template: `<q-date-picker [formField]="signalForm.date"></q-date-picker>`,
})
class SignalFormHost {
    readonly model = signal({ date: false as Date | boolean });
    readonly signalForm = form(this.model, path => required(path.date));
}

describe('QuiltDatePicker', () => {
    let fixture: ComponentFixture<TestHost>;
    let host: TestHost;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TestHost],
        }).compileComponents();

        fixture = TestBed.createComponent(TestHost);
        host = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('adds the base wrapper class', () => {
        const wrapper = fixture.nativeElement.querySelector('q-date-picker') as HTMLElement;
        expect(wrapper.classList).toContain('q-date-picker-wrapper');
    });

    it('shows the trigger with an empty value', () => {
        const trigger = fixture.nativeElement.querySelector('.q-date-picker-trigger') as HTMLButtonElement;
        expect(trigger).toBeTruthy();
        expect(trigger.textContent).toContain('');
    });

    it('displays the value in mm/dd/yyyy format after selecting a day', () => {
        const trigger = fixture.nativeElement.querySelector('.q-date-picker-trigger') as HTMLButtonElement;
        trigger.click();
        fixture.detectChanges();

        const dayButtons = fixture.nativeElement.querySelectorAll('.q-date-picker-day') as NodeListOf<HTMLButtonElement>;
        const day5 = Array.from(dayButtons).find((btn: HTMLButtonElement) => btn.textContent?.trim() === '5');
        expect(day5).toBeTruthy();
        day5!.click();
        fixture.detectChanges();

        const updatedTrigger = fixture.nativeElement.querySelector('.q-date-picker-trigger') as HTMLButtonElement;
        expect(updatedTrigger.textContent).toMatch(/\d{2}\/05\/\d{4}/);
    });

    it('opens the calendar on trigger click', () => {
        const trigger = fixture.nativeElement.querySelector('.q-date-picker-trigger') as HTMLButtonElement;
        trigger.click();
        fixture.detectChanges();

        const dropdown = fixture.nativeElement.querySelector('.q-date-picker-dropdown');
        expect(dropdown).toBeTruthy();
    });

    it('shows the calendar with day names', () => {
        const trigger = fixture.nativeElement.querySelector('.q-date-picker-trigger') as HTMLButtonElement;
        trigger.click();
        fixture.detectChanges();

        const dayNames = fixture.nativeElement.querySelectorAll('.day-name');
        expect(dayNames.length).toBe(7);
    });

    it('selects a day and closes the overlay', () => {
        const trigger = fixture.nativeElement.querySelector('.q-date-picker-trigger') as HTMLButtonElement;
        trigger.click();
        fixture.detectChanges();

        const dayButtons = fixture.nativeElement.querySelectorAll('.q-date-picker-day .q-button-button') as NodeListOf<HTMLButtonElement>;
        expect(dayButtons.length).toBeGreaterThan(0);

        const firstValidDay = Array.from(dayButtons).find((btn: HTMLButtonElement) => !btn.disabled) as HTMLButtonElement;
        expect(firstValidDay).toBeTruthy();
        firstValidDay.click();
        fixture.detectChanges();

        const dropdown = fixture.nativeElement.querySelector('.q-date-picker-dropdown');
        expect(dropdown).toBeNull();
    });

    it('shows prev/next month days as disabled', () => {
        const trigger = fixture.nativeElement.querySelector('.q-date-picker-trigger') as HTMLButtonElement;
        trigger.click();
        fixture.detectChanges();

        const dayButtons = Array.from(fixture.nativeElement.querySelectorAll('.q-date-picker-day .q-button-button')) as HTMLButtonElement[];
        const disabledDays = dayButtons.filter(btn => btn.disabled);
        const enabledDays = dayButtons.filter(btn => !btn.disabled);

        expect(disabledDays.length).toBeGreaterThan(0);
        expect(enabledDays.length).toBeGreaterThan(0);
        expect(dayButtons.length).toBe(42);
    });

    it('navigates months with arrows', () => {
        const trigger = fixture.nativeElement.querySelector('.q-date-picker-trigger') as HTMLButtonElement;
        trigger.click();
        fixture.detectChanges();

        const monthBtn = fixture.nativeElement.querySelector('.q-date-picker-month-btn') as HTMLButtonElement;
        const initialMonth = monthBtn.textContent?.trim();

        const prevBtn = fixture.nativeElement.querySelector('[aria-label="Previous month"]') as HTMLButtonElement;
        prevBtn.click();
        fixture.detectChanges();

        const updatedMonth = fixture.nativeElement.querySelector('.q-date-picker-month-btn')?.textContent?.trim();
        expect(updatedMonth).not.toBe(initialMonth);
    });

    it('applies disabled state', () => {
        host.disabled.set(true);
        fixture.detectChanges();

        const wrapper = fixture.nativeElement.querySelector('q-date-picker') as HTMLElement;
        expect(wrapper.classList).toContain('q-disabled');

        const trigger = fixture.nativeElement.querySelector('.q-date-picker-trigger') as HTMLButtonElement;
        expect(trigger.disabled).toBe(true);
    });

    it('adds invalid styling from signal-form errors', () => {
        const signalFixture = TestBed.createComponent(SignalFormHost);
        signalFixture.detectChanges();

        const wrapper = signalFixture.nativeElement.querySelector('q-date-picker') as HTMLElement;
        expect(wrapper.classList).toContain('q-invalid');
    });

    it('shows the month grid when switching to month view', () => {
        const trigger = fixture.nativeElement.querySelector('.q-date-picker-trigger') as HTMLButtonElement;
        trigger.click();
        fixture.detectChanges();

        const monthBtn = fixture.nativeElement.querySelector('.q-date-picker-month-btn') as HTMLButtonElement;
        monthBtn.click();
        fixture.detectChanges();

        const monthOptions = fixture.nativeElement.querySelectorAll('.q-date-picker-month-option');
        expect(monthOptions.length).toBe(12);
        expect(monthOptions[0].textContent?.trim()).toBe('Jan');
        expect(monthOptions[11].textContent?.trim()).toBe('Dec');
    });

    it('selecting a month in date mode updates the visible month', () => {
        const trigger = fixture.nativeElement.querySelector('.q-date-picker-trigger') as HTMLButtonElement;
        trigger.click();
        fixture.detectChanges();

        const monthBtn = fixture.nativeElement.querySelector('.q-date-picker-month-btn') as HTMLButtonElement;
        monthBtn.click();
        fixture.detectChanges();

        const monthOptions = fixture.nativeElement.querySelectorAll('.q-date-picker-month-option');
        (monthOptions[2] as HTMLButtonElement).click();
        fixture.detectChanges();

        const updatedMonthBtn = fixture.nativeElement.querySelector('.q-date-picker-month-btn') as HTMLButtonElement;
        expect(updatedMonthBtn.textContent?.trim()).toBe('March');
    });

    it('shows the year table when switching to year view', () => {
        const trigger = fixture.nativeElement.querySelector('.q-date-picker-trigger') as HTMLButtonElement;
        trigger.click();
        fixture.detectChanges();

        const yearBtn = fixture.nativeElement.querySelector('.q-date-picker-year-btn') as HTMLButtonElement;
        yearBtn.click();
        fixture.detectChanges();

        const yearOptions = fixture.nativeElement.querySelectorAll('.q-date-picker-year-option');
        expect(yearOptions.length).toBe(10);
    });

    it('navigates the year range with arrows', () => {
        const trigger = fixture.nativeElement.querySelector('.q-date-picker-trigger') as HTMLButtonElement;
        trigger.click();
        fixture.detectChanges();

        const yearBtn = fixture.nativeElement.querySelector('.q-date-picker-year-btn') as HTMLButtonElement;
        yearBtn.click();
        fixture.detectChanges();

        const range = fixture.nativeElement.querySelector('.q-date-picker-range') as HTMLElement;
        const initialRange = range.textContent?.trim();

        const nextRangeBtn = fixture.nativeElement.querySelector('[aria-label="Next range"]') as HTMLButtonElement;
        nextRangeBtn.click();
        fixture.detectChanges();

        const updatedRange = fixture.nativeElement.querySelector('.q-date-picker-range')?.textContent?.trim();
        expect(updatedRange).not.toBe(initialRange);
    });

    it('displays mm/yyyy in month mode', () => {
        host.mode.set('month');
        fixture.detectChanges();

        const trigger = fixture.nativeElement.querySelector('.q-date-picker-trigger') as HTMLButtonElement;
        trigger.click();
        fixture.detectChanges();

        const monthOptions = fixture.nativeElement.querySelectorAll('.q-date-picker-month-option');
        (monthOptions[0] as HTMLButtonElement).click();
        fixture.detectChanges();

        const updatedTrigger = fixture.nativeElement.querySelector('.q-date-picker-trigger') as HTMLButtonElement;
        expect(updatedTrigger.textContent).toMatch(/\d{2}\/\d{4}/);
    });

    it('displays yyyy in year mode', () => {
        host.mode.set('year');
        fixture.detectChanges();

        const trigger = fixture.nativeElement.querySelector('.q-date-picker-trigger') as HTMLButtonElement;
        trigger.click();
        fixture.detectChanges();

        const yearOptions = fixture.nativeElement.querySelectorAll('.q-date-picker-year-option');
        (yearOptions[0] as HTMLButtonElement).click();
        fixture.detectChanges();

        const updatedTrigger = fixture.nativeElement.querySelector('.q-date-picker-trigger') as HTMLButtonElement;
        expect(updatedTrigger.textContent).toMatch(/\d{4}/);
    });
});
