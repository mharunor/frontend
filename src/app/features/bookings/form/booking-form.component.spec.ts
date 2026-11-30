/// <reference types="jasmine" />

import { TestBed } from '@angular/core/testing';
import { BookingRequest } from '../../../models/rental.models';
import { BookingFormComponent } from './booking-form.component';

describe('BookingFormComponent', () => {
    it('creates the booking form with its required model', async () => {
        await TestBed.configureTestingModule({
            imports: [BookingFormComponent]
        }).compileComponents();

        const fixture = TestBed.createComponent(BookingFormComponent);
        const booking: BookingRequest = {
            equipmentId: null,
            customer: '',
            startDate: '',
            endDate: ''
        };
        fixture.componentRef.setInput('booking', booking);
        fixture.detectChanges();

        expect(fixture.componentInstance).toBeTruthy();
    });
});
