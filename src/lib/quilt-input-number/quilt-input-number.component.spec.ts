import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { form, FormField, min } from '@angular/forms/signals';
import { QuiltInputNumber } from './quilt-input-number.component';
import { QuiltInputNumberMode } from './quilt-input-number.types';

@Component({
    imports: [QuiltInputNumber],
    template: `
        <q-input-number
            [mode]="mode()"
            [locale]="locale()"
            [currency]="currency()"
            [useGrouping]="useGrouping()"
            [min]="min()"
            [max]="max()"
            [showButtons]="showButtons()"
            [disabled]="disabled()"
        />
    `,
})
class TestHost {
    readonly mode = signal<QuiltInputNumberMode>('integer');
    readonly locale = signal<string | undefined>('en-US');
    readonly currency = signal('USD');
    readonly useGrouping = signal(true);
    readonly min = signal<number | undefined>(undefined);
    readonly max = signal<number | undefined>(undefined);
    readonly showButtons = signal(false);
    readonly disabled = signal(false);
}

@Component({
    imports: [QuiltInputNumber, FormField],
    template: `<q-input-number [formField]="invalidForm.amount" />`,
})
class InvalidHost {
    readonly model = signal({ amount: 0 });
    readonly invalidForm = form(this.model, path => min(path.amount, 10));
}

describe('QuiltInputNumber', () => {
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

    it('formats integer grouping by default', () => {
        const component = fixture.debugElement.children[0].componentInstance as QuiltInputNumber;
        component.writeValue(1234);
        fixture.detectChanges();

        const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
        expect(input.value).toBe('1,234');
    });

    it('can disable grouping', () => {
        host.useGrouping.set(false);
        fixture.detectChanges();

        const component = fixture.debugElement.children[0].componentInstance as QuiltInputNumber;
        component.writeValue(1234);
        fixture.detectChanges();

        const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
        expect(input.value).toBe('1234');
    });

    it('formats currency only in currency mode', () => {
        host.mode.set('currency');
        host.locale.set('en-US');
        host.currency.set('EUR');
        fixture.detectChanges();

        const component = fixture.debugElement.children[0].componentInstance as QuiltInputNumber;
        component.writeValue(12);
        fixture.detectChanges();

        const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
        expect(input.value).toContain('€');
    });

    it('formats decimal values with the selected locale', () => {
        host.mode.set('decimal');
        host.locale.set('de-DE');
        host.useGrouping.set(false);
        fixture.detectChanges();

        const component = fixture.debugElement.children[0].componentInstance as QuiltInputNumber;
        component.writeValue(12.34);
        fixture.detectChanges();

        const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
        expect(input.value).toBe('12,34');
    });

    it('applies bounds and button changes', () => {
        host.min.set(0);
        host.max.set(10);
        host.showButtons.set(true);
        fixture.detectChanges();

        const component = fixture.debugElement.children[0].componentInstance as QuiltInputNumber;
        component.writeValue(9);
        component.increment();
        expect(component.modelValue()).toBe(10);

        component.increment();
        expect(component.modelValue()).toBe(10);

        component.decrement();
        expect(component.modelValue()).toBe(9);
    });

    it('disables the native input and buttons', () => {
        host.showButtons.set(true);
        host.disabled.set(true);
        fixture.detectChanges();

        const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
        const buttons = fixture.nativeElement.querySelectorAll('.q-input-number-button');

        expect(input.disabled).toBe(true);
        expect(buttons).toHaveLength(2);
        expect((buttons[0] as HTMLButtonElement).disabled).toBe(true);
        expect((buttons[1] as HTMLButtonElement).disabled).toBe(true);
    });

    it('adds invalid state for dirty signal form fields with errors', () => {
        const invalidFixture = TestBed.createComponent(InvalidHost);
        invalidFixture.detectChanges();
        const invalidHost = invalidFixture.componentInstance;
        invalidHost.invalidForm.amount().markAsDirty();
        invalidFixture.detectChanges();

        const input = invalidFixture.nativeElement.querySelector('input') as HTMLInputElement;
        expect(input.classList).toContain('q-invalid');
    });
});
