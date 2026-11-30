/// <reference types="jasmine" />

import { TestBed } from '@angular/core/testing';
import { RentalApiService } from '../../services/rental-api.service';
import { LocationComponent } from './location.component';

describe('LocationComponent', () => {
    it('creates the location lookup component', async () => {
        await TestBed.configureTestingModule({
            imports: [LocationComponent],
            providers: [
                { provide: RentalApiService, useValue: { lookup: jasmine.createSpy('lookup') } }
            ]
        }).compileComponents();

        const fixture = TestBed.createComponent(LocationComponent);
        fixture.detectChanges();

        expect(fixture.componentInstance).toBeTruthy();
    });
});
