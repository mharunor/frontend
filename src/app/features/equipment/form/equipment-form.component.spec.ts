/// <reference types="jasmine" />

import { TestBed } from '@angular/core/testing';
import { EquipmentRequest } from '../../../models/rental.models';
import { EquipmentFormComponent } from './equipment-form.component';

describe('EquipmentFormComponent', () => {
    it('creates the equipment form with its required model', async () => {
        await TestBed.configureTestingModule({
            imports: [EquipmentFormComponent]
        }).compileComponents();

        const fixture = TestBed.createComponent(EquipmentFormComponent);
        const equipment: EquipmentRequest = { name: '', category: '', dailyRate: 0 };
        fixture.componentRef.setInput('equipment', equipment);
        fixture.detectChanges();

        expect(fixture.componentInstance).toBeTruthy();
    });
});
