import { Component, ElementRef, ViewChild, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { MenuService } from '../menu.service';
import { RecetaService } from 'src/app/receta/receta.service';
import { Receta } from 'src/app/receta/receta';
import { Toast } from 'bootstrap';

/**
 * Componente para editar un menú existente.
 * Permite modificar los datos del menú, recetas asociadas y la imagen.
 */
@Component({
  selector: 'app-menu-editar',
  templateUrl: './menu-editar.component.html',
  styleUrls: ['./menu-editar.component.css']
})
export class MenuEditarComponent implements OnInit {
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
  /** ID del menú a editar */
  idMenu!: number;
  /** Valores originales del menú para restaurar en cancelar */
  valoresOriginales: any;

  /**
   * Referencia al elemento del toast de éxito en la plantilla.
   */
  @ViewChild('successToast', { static: false }) successToast!: ElementRef;

  constructor(
    private fb: FormBuilder,
    private menuService: MenuService,
    private recetaService: RecetaService,
    private route: ActivatedRoute
  ) {
    this.menuForm = this.fb.group({
      nombre: ['', Validators.required],
      fechainicio: ['', Validators.required],
      fechafin: ['', Validators.required],
      descripcion: ['', Validators.required],
      recetas: this.fb.array([]),
      foto: [null]
    });
  }

  /**
   * Inicializa el componente cargando recetas y datos del menú.
   */
  ngOnInit(): void {
    this.recetaService.darRecetas().subscribe({
      next: recetas => this.recetasDisponibles = recetas,
      error: err => console.error('Error cargando recetas:', err)
    });

    this.idMenu = Number(this.route.snapshot.paramMap.get('id'));

    this.menuService.darMenu(this.idMenu).subscribe({
      next: menu => {
        this.llenarFormulario(menu["menu"]);
        this.valoresOriginales = JSON.parse(JSON.stringify(menu["menu"]));
      },
      error: err => {
        console.error('Error cargando menú:', err);
        this.errorMessage = 'No se pudo cargar el menú.';
      }
    });
  }

  /**
   * Getter para el FormArray de recetas.
   */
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
   * Convierte una cadena base64 a un objeto File.
   * @param base64 Cadena base64 de la imagen
   * @param filename Nombre del archivo resultante
   * @param mimeType Tipo MIME del archivo (por defecto 'image/png')
   * @returns Archivo File generado
   */
  private base64ToFile(base64: string, filename: string, mimeType: string = 'image/png'): File {
    const byteString = atob(base64);
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }
    return new File([ab], filename, { type: mimeType });
  }

  /**
   * Llena el formulario con los datos del menú recibido.
   * @param menu Objeto con los datos del menú
   */
  private llenarFormulario(menu: any): void {
    this.recetas.clear();
    if (menu.recetas && Array.isArray(menu.recetas)) {
      menu.recetas.forEach((r: any) => {
        this.recetas.push(
          this.fb.group({
            idReceta: [r.id, Validators.required],
            personas: [r.personas, Validators.required]
          })
        );
      });
    }

    this.menuForm.patchValue({
      nombre: menu.nombre,
      fechainicio: menu.fechainicio,
      fechafin: menu.fechafin,
      descripcion: menu.descripcion,
      foto: null
    });

    if (menu.foto) {
      this.imagenPreview = `data:image/png;base64,${menu.foto}`;
      const file = this.base64ToFile(menu.foto, 'menu.png');
      this.archivoSeleccionado = file;
      this.menuForm.patchValue({ foto: file });
    } else {
      this.imagenPreview = null;
      this.archivoSeleccionado = null;
    }
  }

  /**
   * Elimina la imagen seleccionada y limpia los campos relacionados.
   */
  eliminarImagen(): void {
    this.imagenPreview = null;
    this.archivoSeleccionado = null;
    this.menuForm.patchValue({ foto: null });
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
   * Restaura el formulario a los valores originales del menú.
   */
  cancelar(): void {
    if (this.valoresOriginales) {
      const copia = JSON.parse(JSON.stringify(this.valoresOriginales));
      this.llenarFormulario(copia);
      this.errorMessage = null;
      this.archivoSeleccionado = null;
    }
  }

  /**
   * Envía el formulario para guardar los cambios del menú.
   * Valida los campos y construye el FormData para el backend.
   * Muestra un toast de éxito al finalizar correctamente.
   */
  guardarCambios(): void {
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

    const recetasForm = this.recetas.value;
    formData.append('recetas', JSON.stringify(recetasForm));

    if (this.archivoSeleccionado) {
      formData.append('foto', this.archivoSeleccionado);
    }

    this.menuService.editarMenu(this.idMenu, formData).subscribe({
      next: res => {
        this.errorMessage = null;
        this.valoresOriginales = this.menuForm.value;
        const toastEl = this.successToast.nativeElement;
        const toast = new Toast(toastEl);
        toast.show();
      },
      error: err => {
        console.error('Error al editar menú:', err);
        this.errorMessage = err.error?.mensaje || 'Error inesperado al editar el menú.';
      }
    });
  }
}
