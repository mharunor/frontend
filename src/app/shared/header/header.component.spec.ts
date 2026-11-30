/// <reference types="jasmine" />

import { TestBed } from '@angular/core/testing';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
    it('creates the header component', async () => {
        await TestBed.configureTestingModule({
            imports: [HeaderComponent]
        }).compileComponents();

        const fixture = TestBed.createComponent(HeaderComponent);
        fixture.detectChanges();

        expect(fixture.componentInstance).toBeTruthy();
    });
});
