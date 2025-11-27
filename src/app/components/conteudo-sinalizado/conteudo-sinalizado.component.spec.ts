import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConteudoSinalizadoComponent } from './conteudo-sinalizado.component';

describe('ConteudoSinalizadoComponent', () => {
  let component: ConteudoSinalizadoComponent;
  let fixture: ComponentFixture<ConteudoSinalizadoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConteudoSinalizadoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConteudoSinalizadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
