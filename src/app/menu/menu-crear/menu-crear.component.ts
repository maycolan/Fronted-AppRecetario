import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { MenuService } from '../menu.service';
import { RecetaService } from 'src/app/receta/receta.service';
import { Receta } from 'src/app/receta/receta';
import { Toast } from 'bootstrap';
import { Router } from '@angular/router';

/**
 * Componente para la creación de un nuevo menú.
 * Permite ingresar datos básicos, seleccionar recetas y subir una imagen.
 */
@Component({
  selector: 'app-menu-crear',
  templateUrl: './menu-crear.component.html',
  styleUrls: ['./menu-crear.component.css']
})
export class MenuCrearComponent implements OnInit {
  /** Formulario reactivo para el menú */
  menuForm: FormGroup;
  /** Vista previa de la imagen seleccionada */
  imagenPreview: string | ArrayBuffer | null = null;
  /** Archivo de imagen seleccionado */
  archivoSeleccionado: File | null = null;
  /** Recetas disponibles para asociar al menú */
  recetasDisponibles: Receta[] = [];
  /** Mensaje de error para mostrar en la vista */
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private menuService: MenuService,
    private recetaService: RecetaService,
    private router: Router
  ) {
    this.menuForm = this.fb.group({
      nombre: ['', Validators.required],
      fechainicio: ['', Validators.required],
      fechafin: ['', Validators.required],
      descripcion: ['', Validators.required],
      recetas: this.fb.array([
        this.fb.group({
        idReceta: [null, Validators.required],
        personas: [1, Validators.required]
      })]),
      foto: [null]
    });
  }

  @ViewChild('successToast', { static: false }) successToast!: ElementRef;

  /**
   * Inicializa el componente cargando las recetas disponibles.
   */
  ngOnInit(): void {
    this.recetaService.darRecetas().subscribe({
      next: recetas => this.recetasDisponibles = recetas,
      error: err => console.error('Error cargando recetas:', err)
    });
  }

  /** Getter para el FormArray de recetas */
  get recetas(): FormArray {
    return this.menuForm.get('recetas') as FormArray;
  }

  /**
   * Agrega un nuevo grupo de controles para una receta al FormArray.
   */
  agregarReceta(): void {
    this.recetas.push(
      this.fb.group({
        idReceta: [null, Validators.required],
        personas: [1, Validators.required]
      })
    );
  }

  /**
   * Elimina una receta del FormArray por índice.
   * @param index Índice de la receta a eliminar
   */
  eliminarReceta(index: number): void {
    this.recetas.removeAt(index);
  }

  /**
   * Elimina la imagen seleccionada con animación de fade-out.
   */
  eliminarImagen(): void {
    const preview = document.querySelector('.preview-container');
    if (preview) {
      preview.classList.remove('animate-fade-in');
      preview.classList.add('animate-fade-out');
      setTimeout(() => {
        this.imagenPreview = null;
      }, 300); // Duración igual a la animación fadeOut
    } else {
      this.imagenPreview = null;
    }
  }

  /**
   * Maneja la selección de archivo desde el input.
   * @param event Evento de cambio de archivo
   */
  manejarArchivo(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    this.procesarArchivo(file);
  }

  /**
   * Maneja el evento de drop para cargar una imagen.
   * @param event Evento de drop
   */
  manejarDrop(event: DragEvent): void {
    event.preventDefault();
    const file = event.dataTransfer?.files[0];
    this.procesarArchivo(file);
  }

  /**
   * Permite el drop de archivos sobre el área de carga.
   * @param event Evento de dragover
   */
  permitirDrop(event: DragEvent): void {
    event.preventDefault();
  }

  /**
   * Procesa el archivo seleccionado y genera la vista previa.
   * @param file Archivo de imagen
   */
  private procesarArchivo(file?: File): void {
    if (file) {
      this.archivoSeleccionado = file;
      this.menuForm.patchValue({ foto: file });

      const reader = new FileReader();
      reader.onload = () => this.imagenPreview = reader.result;
      reader.readAsDataURL(file);
    }
  }

  /**
   * Resetea el formulario y limpia los datos temporales.
   */
  cancelar(): void {
    this.menuForm.reset();
    this.recetas.clear();
    this.imagenPreview = null;
    this.archivoSeleccionado = null;
    this.errorMessage = null;
  }

  /**
   * Envía el formulario para crear un nuevo menú.
   * Valida los campos y construye el FormData para el backend.
   */
  agregar(): void {
    if (this.menuForm.invalid) {
      this.menuForm.markAllAsTouched();
      this.errorMessage = 'Por favor complete todos los campos obligatorios.';
      return;
    }

    const formData = new FormData();
    formData.append('nombre', this.menuForm.get('nombre')?.value || '');
    formData.append('fechainicio', this.menuForm.get('fechainicio')?.value || '');
    formData.append('fechafin', this.menuForm.get('fechafin')?.value || '');
    formData.append('descripcion', this.menuForm.get('descripcion')?.value || '');
    formData.append('autor_id', sessionStorage.getItem('idUsuario') || '');

    const recetasArray = this.recetas.value.map((r: any) => ({
      idReceta: Number(r.idReceta),
      personas: Number(r.personas)
    }));
    formData.append('recetas', JSON.stringify(recetasArray));

    if (this.archivoSeleccionado) {
      formData.append('foto', this.archivoSeleccionado, this.archivoSeleccionado.name);
    }

    this.menuService.crearMenuConFoto(formData).subscribe({
      next: res => {
        console.log('Menú creado:', res);
        this.errorMessage = null;
        this.cancelar();

        const toastEl = this.successToast.nativeElement;
        const toast = new Toast(toastEl);
        toast.show();
        setTimeout(() => {
          this.router.navigate(['/menus']);
        }, 1000);
      },
      error: err => {
        console.error('Error al crear menú:', err);
        this.errorMessage = err.error?.mensaje || 'Error inesperado al crear el menú. Intente nuevamente.';
      }
    });
  }
}
