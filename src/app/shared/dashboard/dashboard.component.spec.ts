/// <reference types="jasmine" />

import { TestBed } from '@angular/core/testing';
import { RentalState } from '../../models/rental.models';
import { DashboardComponent } from './dashboard.component';

describe('DashboardComponent', () => {
    it('creates the dashboard with rental state', async () => {
        await TestBed.configureTestingModule({
            imports: [DashboardComponent]
        }).compileComponents();

        const fixture = TestBed.createComponent(DashboardComponent);
        const state: RentalState = { equipment: [], bookings: [] };
        fixture.componentRef.setInput('state', state);
        fixture.detectChanges();

        expect(fixture.componentInstance).toBeTruthy();
    });
});
