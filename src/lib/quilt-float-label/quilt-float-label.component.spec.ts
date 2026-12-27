import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QuiltFloatLabel } from './quilt-float-label.component';
import { QuiltFloatLabelVariant } from './quilt-float-label.types';

@Component({
    imports: [QuiltFloatLabel],
    template: `
        <q-float-label [variant]="variant()">
            <input type="text" />
            <label>Name</label>
        </q-float-label>
    `,
})
class TestHost {
    readonly variant = signal<QuiltFloatLabelVariant>('over');
}

describe('QuiltFloatLabel', () => {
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

    it('defaults to the over variant', () => {
        const component = fixture.nativeElement.querySelector('q-float-label') as HTMLElement;

        expect(component.classList).toContain('q-float-label');
        expect(component.classList).toContain('q-float-label-over');
    });

    it('supports the on variant', () => {
        host.variant.set('on');
        fixture.detectChanges();

        const component = fixture.nativeElement.querySelector('q-float-label') as HTMLElement;
        expect(component.classList).toContain('q-float-label-on');
    });

    it('projects the input and label', () => {
        const component = fixture.nativeElement.querySelector('q-float-label') as HTMLElement;

        expect(component.querySelector('input')).not.toBeNull();
        expect(component.querySelector('label')?.textContent).toBe('Name');
    });
});
