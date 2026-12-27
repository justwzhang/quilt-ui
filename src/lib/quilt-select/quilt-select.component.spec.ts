import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QuiltSelect } from './quilt-select.component';
import { QuiltSelectOption } from './quilt-select.types';

@Component({
  imports: [QuiltSelect],
  template: `
    <q-select
      [options]="options"
      [placeholder]="placeholder"
      [filtered]="filtered"
      [filterBy]="filterBy"
      [showClear]="showClear"
      [multiple]="multiple"
      [chips]="chips"
    >
      <ng-template #item let-option="item">
        <span class="custom-option">{{ option.label }}</span>
      </ng-template>
      <ng-template #selectedItem let-selected="selectedItem">
        @if (selected) {
          <span class="selected-option">{{ selected.label }}</span>
        }
      </ng-template>
      <ng-template #chip let-chip="chip">
        <span class="custom-chip">{{ chip.label }}</span>
      </ng-template>
    </q-select>
  `,
})
class TestHost {
  options: QuiltSelectOption[] = [
    { label: 'Alpha', value: 'alpha' },
    { label: 'Beta', value: 'beta' },
  ];
  placeholder = 'Choose';
  filtered = false;
  filterBy = 'label';
  showClear = false;
  multiple = false;
  chips = false;
}

describe('QuiltSelect', () => {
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

  function openMenu(): void {
    const trigger = fixture.nativeElement.querySelector('.q-select-trigger') as HTMLButtonElement;
    trigger.click();
    fixture.detectChanges();
  }

  it('renders the placeholder and opens the option menu', () => {
    const trigger = fixture.nativeElement.querySelector('.q-select-trigger') as HTMLButtonElement;
    expect(trigger.textContent).toContain('Choose');

    openMenu();

    const options = fixture.nativeElement.querySelectorAll('.q-select-option');
    expect(options).toHaveLength(2);
  });

  it('selects an option and updates the trigger value', () => {
    openMenu();

    const option = fixture.nativeElement.querySelector('.q-select-option') as HTMLButtonElement;
    option.click();
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector('.q-select-trigger') as HTMLButtonElement;
    expect(trigger.textContent).toContain('Alpha');
    expect(fixture.nativeElement.querySelector('.q-select-menu')).toBeNull();
  });

  it('filters options using filterBy', () => {
    host.filtered = true;
    host.filterBy = 'value';
    fixture.detectChanges();
    openMenu();

    const filter = fixture.nativeElement.querySelector('.q-select-filter') as HTMLInputElement;
    filter.value = 'bet';
    filter.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();

    const options = fixture.nativeElement.querySelectorAll('.q-select-option');
    expect(options).toHaveLength(1);
    expect(options[0].textContent).toContain('Beta');
  });

  it('clears a selected option when showClear is enabled', () => {
    host.showClear = true;
    fixture.detectChanges();
    openMenu();

    (fixture.nativeElement.querySelector('.q-select-option') as HTMLButtonElement).click();
    fixture.detectChanges();

    const clear = fixture.nativeElement.querySelector('.q-select-clear') as HTMLButtonElement;
    expect(clear).not.toBeNull();
    clear.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.q-select-trigger').textContent).toContain('Choose');
  });

  it('renders item and selectedItem template outlets inside option buttons', () => {
    openMenu();

    const option = fixture.nativeElement.querySelector('.q-select-option') as HTMLButtonElement;
    expect(option.querySelector('.custom-option')?.textContent).toContain('Alpha');

    option.click();
    fixture.detectChanges();
    openMenu();

    const selected = fixture.nativeElement.querySelector('.selected-option');
    expect(selected?.textContent).toContain('Alpha');
  });

  it('toggles multiple values without closing the menu', () => {
    host.multiple = true;
    fixture.detectChanges();
    openMenu();

    let options = fixture.nativeElement.querySelectorAll('.q-select-option') as NodeListOf<HTMLButtonElement>;
    options[0].click();
    fixture.detectChanges();
    options[1].click();
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector('.q-select-trigger') as HTMLButtonElement;
    expect(trigger.textContent).toContain('Alpha (+1 more)');
    expect(fixture.nativeElement.querySelector('.q-select-menu')).not.toBeNull();

    options = fixture.nativeElement.querySelectorAll('.q-select-option') as NodeListOf<HTMLButtonElement>;
    options[0].click();
    fixture.detectChanges();

    expect(trigger.textContent).toContain('Beta');
  });

  it('renders selected values as custom chips and removes them', () => {
    host.multiple = true;
    host.chips = true;
    fixture.detectChanges();
    openMenu();

    let options = fixture.nativeElement.querySelectorAll('.q-select-option') as NodeListOf<HTMLButtonElement>;
    options[0].click();
    fixture.detectChanges();
    options[1].click();
    fixture.detectChanges();

    const chips = fixture.nativeElement.querySelectorAll('.q-select-chip');
    expect(chips).toHaveLength(2);
    expect(chips[0].querySelector('.custom-chip')?.textContent).toContain('Alpha');

    (chips[0].querySelector('.q-select-chip-remove') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('.q-select-chip')).toHaveLength(1);
  });
});
