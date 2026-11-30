/// <reference types="jasmine" />

import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NavigationComponent } from './navigation.component';

describe('NavigationComponent', () => {
    it('creates the navigation component', async () => {
        await TestBed.configureTestingModule({
            imports: [NavigationComponent],
            providers: [provideRouter([])]
        }).compileComponents();

        const fixture = TestBed.createComponent(NavigationComponent);
        fixture.detectChanges();

        expect(fixture.componentInstance).toBeTruthy();
    });
});
