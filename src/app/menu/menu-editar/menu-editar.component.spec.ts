import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MenuEditarComponent } from './menu-editar.component';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, throwError } from 'rxjs';
import { MenuService } from '../menu.service';
import { RecetaService } from 'src/app/receta/receta.service';
import { Receta } from 'src/app/receta/receta';
import { ElementRef } from '@angular/core';
import { EncabezadoComponent } from 'src/app/encabezado-app/encabezado/encabezado.component';

describe('MenuEditarComponent', () => {
  let component: MenuEditarComponent;
  let fixture: ComponentFixture<MenuEditarComponent>;
  let mockMenuService: jasmine.SpyObj<MenuService>;
  let mockRecetaService: jasmine.SpyObj<RecetaService>;
  let mockActivatedRoute: any;

  beforeEach(async () => {
    mockMenuService = jasmine.createSpyObj('MenuService', ['darMenu', 'editarMenu']);
    mockRecetaService = jasmine.createSpyObj('RecetaService', ['darRecetas']);
    mockActivatedRoute = {
      snapshot: { paramMap: new Map([['id', '10']]) }
    };

    await TestBed.configureTestingModule({
      declarations: [MenuEditarComponent,EncabezadoComponent],
      imports: [ReactiveFormsModule],
      providers: [
        FormBuilder,
        { provide: MenuService, useValue: mockMenuService },
        { provide: RecetaService, useValue: mockRecetaService },
        { provide: ActivatedRoute, useValue: mockActivatedRoute }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(MenuEditarComponent);
    component = fixture.componentInstance;

    component.successToast = new ElementRef(document.createElement('div'));
  });

  it('debería crearse el componente', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('debería cargar recetas y menú correctamente', () => {
      const recetasMock: Receta[] = [{ id: 1, nombre: 'Pizza' } as Receta];
      const menuMock = {
        menu: {
          nombre: 'Menu Test',
          fechainicio: '2023-01-01',
          fechafin: '2023-01-07',
          descripcion: 'Desc',
          recetas: [{ id: 1, personas: 2 }]
        }
      };
      mockRecetaService.darRecetas.and.returnValue(of(recetasMock));
      mockMenuService.darMenu.and.returnValue(of(menuMock));

      component.ngOnInit();

      expect(component.recetasDisponibles).toEqual(recetasMock);
      expect(component.menuForm.value.nombre).toBe('Menu Test');
    });

    it('debería manejar error al cargar menú', () => {
      mockRecetaService.darRecetas.and.returnValue(of([]));
      mockMenuService.darMenu.and.returnValue(throwError(() => 'error'));

      component.ngOnInit();

      expect(component.errorMessage).toBe('No se pudo cargar el menú.');
    });
  });

  it('debería agregar y eliminar recetas del formulario', () => {
    expect(component.recetas.length).toBe(0);
    component.agregarReceta();
    expect(component.recetas.length).toBe(1);

    component.eliminarReceta(0);
    expect(component.recetas.length).toBe(0);
  });

  it('debería eliminar la imagen seleccionada', () => {
    component.imagenPreview = 'data:image/png;base64,aaa';
    component.archivoSeleccionado = new File([], 'test.png');
    component.menuForm.patchValue({ foto: component.archivoSeleccionado });

    component.eliminarImagen();

    expect(component.imagenPreview).toBeNull();
    expect(component.archivoSeleccionado).toBeNull();
    expect(component.menuForm.get('foto')?.value).toBeNull();
  });

  it('debería procesar archivo desde input file', () => {
    const file = new File(['contenido'], 'test.png', { type: 'image/png' });
    const event = { target: { files: [file] } } as any;

    component.manejarArchivo(event);

    expect(component.archivoSeleccionado).toBe(file);
  });


  it('debería permitir drop sin error', () => {
    const preventSpy = jasmine.createSpy();
    const event = { preventDefault: preventSpy } as any;

    component.permitirDrop(event);

    expect(preventSpy).toHaveBeenCalled();
  });

  it('debería restaurar valores originales en cancelar()', () => {
    const menuOriginal = {
      nombre: 'Original',
      fechainicio: '2023-01-01',
      fechafin: '2023-01-07',
      descripcion: 'Desc original',
      recetas: []
    };
    component['llenarFormulario'](menuOriginal);
    component.valoresOriginales = menuOriginal;

    component.menuForm.patchValue({ nombre: 'Modificado' });
    component.cancelar();

    expect(component.menuForm.value.nombre).toBe('Original');
  });

  describe('guardarCambios', () => {
    it('debería mostrar error si el formulario es inválido', () => {
      component.guardarCambios();
      expect(component.errorMessage).toBe('Por favor complete todos los campos obligatorios.');
    });

    it('debería guardar cambios correctamente', () => {
      component.idMenu = 10;
      component.menuForm.patchValue({
        nombre: 'Menu Guardado',
        fechainicio: '2023-01-01',
        fechafin: '2023-01-07',
        descripcion: 'Desc'
      });
      mockMenuService.editarMenu.and.returnValue(of({}));

      spyOn<any>(component, 'llenarFormulario');

      component.guardarCambios();

      expect(component.errorMessage).toBeNull();
      expect(mockMenuService.editarMenu).toHaveBeenCalled();
    });

    it('debería manejar error al guardar cambios', () => {
      component.idMenu = 10;
      component.menuForm.patchValue({
        nombre: 'Menu Guardado',
        fechainicio: '2023-01-01',
        fechafin: '2023-01-07',
        descripcion: 'Desc'
      });
      mockMenuService.editarMenu.and.returnValue(throwError(() => ({ error: { mensaje: 'Error API' } })));

      component.guardarCambios();

      expect(component.errorMessage).toBe('Error API');
    });
  });
});
