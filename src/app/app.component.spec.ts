/// <reference types="jasmine" />

import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { AppComponent } from './app.component';
import { RentalStore } from './store/rental.store';

describe('AppComponent', () => {
    it('creates the root component and starts loading rental data', async () => {
        const store = {
            state$: of({ equipment: [], bookings: [] }),
            error$: of(''),
            busy$: of(false),
            load: jasmine.createSpy('load')
        };

        await TestBed.configureTestingModule({
            imports: [AppComponent],
            providers: [
                provideRouter([]),
                { provide: RentalStore, useValue: store }
            ]
        }).compileComponents();

        const fixture = TestBed.createComponent(AppComponent);
        fixture.detectChanges();

        expect(fixture.componentInstance).toBeTruthy();
        expect(store.load).toHaveBeenCalled();
    });
});
