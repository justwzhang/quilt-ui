import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QuiltButton } from './quilt-button.component';
import { QuiltComponentVarients } from '../../shared/shared-styles';

@Component({
  imports: [QuiltButton],
  template: `
    <q-button
      [variant]="variant()"
      [severity]="severity()"
      [disabled]="disabled()"
      [rounded]="rounded()"
    >
      Save
    </q-button>
  `,
})
class TestHost {
  readonly variant = signal<'default' | 'outlined' | 'text'>('default');
  readonly severity = signal<QuiltComponentVarients>('primary');
  readonly disabled = signal(false);
  readonly rounded = signal(false);
}

describe('QuiltButton', () => {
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

  it('renders projected content in a native button', () => {
    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;

    expect(button.textContent).toContain('Save');
  });

  it('applies variant, severity, rounded, and disabled classes', () => {
    host.variant.set('outlined');
    host.severity.set('danger');
    host.disabled.set(true);
    host.rounded.set(true);
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;

    expect(button.classList).toContain('outlined');
    expect(button.classList).toContain('danger');
    expect(button.classList).toContain('rounded');
    expect(button.classList).toContain('disabled');
    expect(button.disabled).toBe(true);
  });

  it('supports the text variant', () => {
    host.variant.set('text');
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.classList).toContain('text');
  });
});
