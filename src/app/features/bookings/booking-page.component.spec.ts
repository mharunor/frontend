/// <reference types="jasmine" />

import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { RentalStore } from '../../store/rental.store';
import { BookingPageComponent } from './booking-page.component';

describe('BookingPageComponent', () => {
    it('creates the booking page', async () => {
        const store = {
            state$: of({ equipment: [], bookings: [] }),
            busy$: of(false),
            write: jasmine.createSpy('write'),
            remove: jasmine.createSpy('remove')
        };

        await TestBed.configureTestingModule({
            imports: [BookingPageComponent],
            providers: [{ provide: RentalStore, useValue: store }]
        }).compileComponents();

        const fixture = TestBed.createComponent(BookingPageComponent);
        fixture.detectChanges();

        expect(fixture.componentInstance).toBeTruthy();
    });
});
