import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QuiltTextInput } from './quilt-text-input.directive';

@Component({
  imports: [QuiltTextInput],
  template: `
    <input
      qTextInput
      [value]="value()"
      [disabled]="disabled()"
      [readonly]="readonly()"
      [placeholder]="placeholder()"
      [maxlength]="maxlength()"
      [pattern]="pattern()"
    />
  `,
})
class TestHost {
  readonly value = signal('');
  readonly disabled = signal(false);
  readonly readonly = signal(false);
  readonly placeholder = signal('Search');
  readonly maxlength = signal(12);
  readonly pattern = signal<string | readonly RegExp[] | undefined>(undefined);
}

describe('QuiltTextInput', () => {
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

  it('uses the explicit value input and adds base styling', () => {
    host.value.set('test');
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;

    expect(input.value).toBe('test');
    expect(input.classList).toContain('q-inputtext');
  });

  it('writes native attributes', () => {
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;

    expect(input.placeholder).toBe('Search');
    expect(input.maxLength).toBe(12);
  });

  it('applies disabled behavior for disabled or readonly state', () => {
    host.readonly.set(true);
    fixture.detectChanges();

    let input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.disabled).toBe(true);
    expect(input.classList).toContain('q-disabled');

    host.readonly.set(false);
    host.disabled.set(true);
    fixture.detectChanges();

    input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.disabled).toBe(true);
  });

  it('falls back to an empty string when no value is provided', () => {
    host.value.set(undefined as unknown as string);
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.value).toBe('');
  });

  it('does not render undefined when placeholder is absent', () => {
    host.placeholder.set(undefined as unknown as string);
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.value).toBe('');
    expect(input.placeholder).toBe('');
  });

  it('converts signal-form regex patterns to a native pattern string', () => {
    host.pattern.set([/^[a-z]+$/, /^[0-9]+$/]);
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.pattern).toBe('(?:^[a-z]+$|^[0-9]+$)');
  });
});
