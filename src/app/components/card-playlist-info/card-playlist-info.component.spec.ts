import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardPlaylistInfoComponent } from './card-playlist-info.component';

describe('CardPlaylistInfoComponent', () => {
  let component: CardPlaylistInfoComponent;
  let fixture: ComponentFixture<CardPlaylistInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardPlaylistInfoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardPlaylistInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
