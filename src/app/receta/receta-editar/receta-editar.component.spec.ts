/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';
import { FormArray, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RecetaEditarComponent } from './receta-editar.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';
import { ToastrModule } from 'ngx-toastr';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { EncabezadoComponent } from 'src/app/encabezado-app/encabezado/encabezado.component';


describe('RecetaEditarComponent', () => {
  let component: RecetaEditarComponent;
  let fixture: ComponentFixture<RecetaEditarComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RecetaEditarComponent, EncabezadoComponent ],
      imports: [
        HttpClientTestingModule,
        RouterTestingModule,
        ToastrModule.forRoot(),
        BrowserAnimationsModule,
        ReactiveFormsModule,
        FormsModule
      ]
    })
    .compileComponents();
  }));

beforeEach(() => {
  fixture = TestBed.createComponent(RecetaEditarComponent);
  component = fixture.componentInstance;

  component.receta = {
    id: 1,
    nombre: 'Pizza',
    duracion: 1,
    porcion: 2,
    preparacion: 'Hornear',
    ingredientes: []
  };

  component.listaIngredientes = [
    { id: 10, nombre: 'Queso', unidad: 'gr', costo: 5000, calorias: 200, sitio: 'https://example.com/queso' },
    { id: 11, nombre: 'Harina', unidad: 'kg', costo: 3000, calorias: 350, sitio: 'https://example.com/harina' }
  ];

  component.recetaForm = new FormGroup({
    nombre: new FormControl(component.receta.nombre, { validators: [Validators.required, Validators.minLength(2)] }),
    duracion: new FormControl(component.receta.duracion, { validators: [Validators.required] }),
    porcion: new FormControl(component.receta.porcion, { validators: [Validators.required] }),
    preparacion: new FormControl(component.receta.preparacion, { validators: [Validators.required, Validators.minLength(2)] }),
    ingredientes: new FormArray([])
  });

  fixture.detectChanges();
});


  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
