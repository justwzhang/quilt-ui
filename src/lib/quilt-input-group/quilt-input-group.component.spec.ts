import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QuiltButton } from '../quilt-button/quilt-button.component';
import { QuiltTextInput } from '../quilt-text-input/quilt-text-input.directive';
import { QuiltInputGroup } from './quilt-input-group.component';
import { QuiltInputGroupExtra } from './quilt-input-group-extra.component';

@Component({
    imports: [QuiltInputGroup, QuiltInputGroupExtra, QuiltTextInput, QuiltButton],
    template: `
        <q-input-group>
            <q-input-group-extra>https://</q-input-group-extra>
            <input qTextInput type="text" placeholder="example.com" />
            <q-button severity="primary">Go</q-button>
        </q-input-group>
    `,
})
class TestHost {}

describe('QuiltInputGroup', () => {
    let fixture: ComponentFixture<TestHost>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TestHost],
        }).compileComponents();

        fixture = TestBed.createComponent(TestHost);
        fixture.detectChanges();
    });

    it('projects form components and extras into a single group', () => {
        const group = fixture.nativeElement.querySelector('q-input-group') as HTMLElement;

        expect(group.classList).toContain('q-input-group');
        expect(group.querySelector('q-input-group-extra')).not.toBeNull();
        expect(group.querySelector('input[qTextInput]')).not.toBeNull();
        expect(group.querySelector('q-button')).not.toBeNull();
    });

    it('projects content into the input group extra', () => {
        const extra = fixture.nativeElement.querySelector('q-input-group-extra') as HTMLElement;

        expect(extra.classList).toContain('q-input-group-extra');
        expect(extra.textContent).toContain('https://');
    });
});
