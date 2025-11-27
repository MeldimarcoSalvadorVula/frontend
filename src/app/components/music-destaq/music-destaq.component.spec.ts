import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MusicDestaqComponent } from './music-destaq.component';

describe('MusicDestaqComponent', () => {
  let component: MusicDestaqComponent;
  let fixture: ComponentFixture<MusicDestaqComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MusicDestaqComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MusicDestaqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
