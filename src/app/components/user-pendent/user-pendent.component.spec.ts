import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserPendentComponent } from './user-pendent.component';

describe('UserPendentComponent', () => {
  let component: UserPendentComponent;
  let fixture: ComponentFixture<UserPendentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserPendentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserPendentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
