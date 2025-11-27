import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArtistFolowedComponent } from './artist-folowed.component';

describe('ArtistFolowedComponent', () => {
  let component: ArtistFolowedComponent;
  let fixture: ComponentFixture<ArtistFolowedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArtistFolowedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ArtistFolowedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
