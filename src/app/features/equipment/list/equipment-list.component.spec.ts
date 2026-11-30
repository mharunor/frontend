/// <reference types="jasmine" />

import { TestBed } from '@angular/core/testing';
import { EquipmentListComponent } from './equipment-list.component';

describe('EquipmentListComponent', () => {
    it('creates the equipment list', async () => {
        await TestBed.configureTestingModule({
            imports: [EquipmentListComponent]
        }).compileComponents();

        const fixture = TestBed.createComponent(EquipmentListComponent);
        fixture.detectChanges();

        expect(fixture.componentInstance).toBeTruthy();
    });
});
