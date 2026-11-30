/// <reference types="jasmine" />

import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { RentalStore } from '../../store/rental.store';
import { EquipmentPageComponent } from './equipment-page.component';

describe('EquipmentPageComponent', () => {
    it('creates the equipment page', async () => {
        const store = {
            state$: of({ equipment: [], bookings: [] }),
            busy$: of(false),
            write: jasmine.createSpy('write'),
            remove: jasmine.createSpy('remove')
        };

        await TestBed.configureTestingModule({
            imports: [EquipmentPageComponent],
            providers: [{ provide: RentalStore, useValue: store }]
        }).compileComponents();

        const fixture = TestBed.createComponent(EquipmentPageComponent);
        fixture.detectChanges();

        expect(fixture.componentInstance).toBeTruthy();
    });
});
