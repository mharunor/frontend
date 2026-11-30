/// <reference types="jasmine" />

import { TestBed } from '@angular/core/testing';
import { BookingListComponent } from './booking-list.component';

describe('BookingListComponent', () => {
    it('creates the booking list', async () => {
        await TestBed.configureTestingModule({
            imports: [BookingListComponent]
        }).compileComponents();

        const fixture = TestBed.createComponent(BookingListComponent);
        fixture.detectChanges();

        expect(fixture.componentInstance).toBeTruthy();
    });
});
