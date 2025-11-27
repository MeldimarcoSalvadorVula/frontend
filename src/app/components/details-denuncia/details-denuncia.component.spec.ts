import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsDenunciaComponent } from './details-denuncia.component';

describe('DetailsDenunciaComponent', () => {
  let component: DetailsDenunciaComponent;
  let fixture: ComponentFixture<DetailsDenunciaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsDenunciaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailsDenunciaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
