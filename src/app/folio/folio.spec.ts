import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { Folio } from './folio';
import { Notes } from '../services/notes';

describe('Folio', () => {
  let component: Folio;
  let fixture: ComponentFixture<Folio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Folio],
      providers: [
        {
          provide: Notes,
          useValue: {
            getNotes: () => of([]),
            createNote: () => of({ id: 1, title: 'Test', content: 'Test content' }),
            deleteNote: () => of(undefined),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Folio);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
