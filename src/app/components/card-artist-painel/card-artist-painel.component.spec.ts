import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardArtistPainelComponent } from './card-artist-painel.component';

describe('CardArtistPainelComponent', () => {
  let component: CardArtistPainelComponent;
  let fixture: ComponentFixture<CardArtistPainelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardArtistPainelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardArtistPainelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
