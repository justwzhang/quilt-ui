import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QuiltOverlay } from './quilt-overlay.component';

describe('QuiltOverlay', () => {
  let fixture: ComponentFixture<QuiltOverlay>;
  let component: QuiltOverlay;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuiltOverlay],
    }).compileComponents();

    fixture = TestBed.createComponent(QuiltOverlay);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('shows and hides anchored overlay content', () => {
    fixture.componentRef.setInput('mode', 'overlay');
    fixture.detectChanges();

    component.show();
    fixture.detectChanges();

    expect(component.visible()).toBe(true);
    expect(fixture.nativeElement.querySelector('.q-overlay-root')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('.q-overlay-root').classList).not.toContain('q-overlay-modal');

    component.hide();
    fixture.detectChanges();

    expect(component.visible()).toBe(false);
    expect(fixture.nativeElement.querySelector('.q-overlay-root')).toBeNull();
  });

  it('applies modal mode and responsive direction', () => {
    fixture.componentRef.setInput('mode', 'modal');
    fixture.componentRef.setInput('responsive', { direction: 'bottom-end' });
    fixture.detectChanges();

    component.show();
    fixture.detectChanges();

    const root = fixture.nativeElement.querySelector('.q-overlay-root') as HTMLElement;
    expect(root.classList).toContain('q-overlay-modal');
    expect(root.classList).toContain('q-overlay-bottom-end');
  });

  it('closes on Escape when hideOnEscape is enabled', () => {
    fixture.componentRef.setInput('mode', 'overlay');
    fixture.detectChanges();
    component.show();

    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Escape' }));

    expect(component.visible()).toBe(false);
  });

  it('emits show and hide lifecycle events', () => {
    const shown = vi.fn();
    const hidden = vi.fn();
    component.onShow.subscribe(shown);
    component.onHide.subscribe(hidden);

    component.show();
    component.hide();

    expect(shown).toHaveBeenCalledOnce();
    expect(hidden).toHaveBeenCalledOnce();
  });

  it('supports toggling visibility', () => {
    component.toggle();
    expect(component.visible()).toBe(true);

    component.toggle();
    expect(component.visible()).toBe(false);
  });
});
