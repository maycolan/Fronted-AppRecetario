/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';
import { ToastrModule } from 'ngx-toastr';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RecetaDetalleComponent } from './receta-detalle.component';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

describe('RecetaDetalleComponent', () => {
  let component: RecetaDetalleComponent;
  let fixture: ComponentFixture<RecetaDetalleComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RecetaDetalleComponent ],
      imports: [ReactiveFormsModule,         BrowserAnimationsModule,
              ToastrModule.forRoot(),]
    })
    .compileComponents();
  }));

    beforeEach(() => {
      fixture = TestBed.createComponent(RecetaDetalleComponent);
      component = fixture.componentInstance;


      component.recetaDetalle = {
        duracion: 10,
        ingredientes: [],
        preparacion: 'Paso a paso',
        id: 1,
        nombre: 'Receta 1',
        porcion: 1,
      };

      component.porcionForm = new FormGroup({
        porcion: new FormControl(1)
      });

      fixture.detectChanges();
    });


  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
