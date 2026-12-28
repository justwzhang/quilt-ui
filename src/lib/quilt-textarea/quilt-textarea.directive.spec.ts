import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { form, FormField, required } from '@angular/forms/signals';
import { QuiltTextarea } from './quilt-textarea.directive';

@Component({
    imports: [QuiltTextarea],
    template: `
        <textarea
            qTextarea
            [autoResize]="autoResize()"
            [disableResize]="disableResize()"
            [disabled]="disabled()"
            [readonly]="readonly()"
            [value]="value()"
        ></textarea>
    `,
})
class TestHost {
    readonly autoResize = signal(false);
    readonly disableResize = signal(true);
    readonly disabled = signal(false);
    readonly readonly = signal(false);
    readonly value = signal('');
}

@Component({
    selector: 'signal-form-host',
    imports: [QuiltTextarea, FormField],
    template: `<textarea qTextarea [formField]="signalForm.message"></textarea>`,
})
class SignalFormHost {
    readonly model = signal({ message: false as string | boolean });
    readonly signalForm = form(this.model, path => required(path.message));
}

describe('QuiltTextarea', () => {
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

    it('adds the base textarea class', () => {
        const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
        expect(textarea.classList).toContain('q-textarea');
    });

    it('applies disabled and readonly states', () => {
        host.disabled.set(true);
        host.readonly.set(true);
        fixture.detectChanges();

        const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
        expect(textarea.disabled).toBe(true);
        expect(textarea.readOnly).toBe(true);
        expect(textarea.classList).toContain('q-disabled');
    });

    it('adds the auto-resize class', () => {
        host.autoResize.set(true);
        fixture.detectChanges();

        const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
        expect(textarea.classList).toContain('q-textarea-resizable');
    });

    it('disables resize by default', () => {
        const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
        expect(textarea.classList).toContain('q-textarea-no-resize');
    });

    it('restores the resize handle when disableResize is false', () => {
        host.disableResize.set(false);
        fixture.detectChanges();

        const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
        expect(textarea.classList).not.toContain('q-textarea-no-resize');
    });

    it('adds q-filled for a value', () => {
        host.value.set('Text');
        fixture.detectChanges();

        const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
        expect(textarea.classList).toContain('q-filled');
    });

    it('adds invalid styling from signal-form errors', () => {
        const signalFixture = TestBed.createComponent(SignalFormHost);
        signalFixture.detectChanges();

        const textarea = signalFixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
        expect(textarea.classList).toContain('q-invalid');
        expect(textarea.getAttribute('aria-invalid')).toBe('true');
    });
});
