import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

/**
 * Servicio para gestionar operaciones CRUD de menús mediante API REST.
 * Incluye autenticación por token en los encabezados.
 */
@Injectable({
  providedIn: 'root'
})
export class MenuService {

  /** URL base de la API, obtenida de las variables de entorno */
  private apiUrl = environment.apiUrl;

  /**
   * Constructor: inyecta el cliente HTTP para realizar peticiones.
   * @param http Cliente HTTP de Angular
   */
  constructor(private http: HttpClient) {}

  /**
   * Devuelve los encabezados HTTP con el token de autenticación.
   * @returns HttpHeaders con el token Bearer
   */
  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Authorization': `Bearer ${sessionStorage.getItem('token')}`
    });
  }

  /**
   * Obtiene la lista de todos los menús.
   * @returns Observable con la respuesta de la API
   */
  darMenus(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/menus`, {
      headers: this.getHeaders()
    });
  }

  /**
   * Crea un nuevo menú con foto y recetas.
   * Usa FormData para permitir la subida de archivos.
   * @param formData FormData con los datos del menú
   * @returns Observable con la respuesta de la API
   */
  crearMenuConFoto(formData: FormData): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/menus`, formData, {
      headers: this.getHeaders()
    });
  }


  /**
   * Obtiene los datos de un menú específico por su ID.
   * @param idMenu ID del menú a consultar
   * @returns Observable con la respuesta de la API
   */
  darMenu(idMenu: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/menu/${idMenu}`, {
      headers: this.getHeaders()
    });
  }

  /**
   * Crea un nuevo menú asociado al usuario actual.
   * @param menu Objeto con los datos del menú a crear
   * @returns Observable con la respuesta de la API
   */
  crearMenu(menu: any): Observable<any> {
    const idUsuario = sessionStorage.getItem('idUsuario');
    return this.http.post<any>(`${this.apiUrl}/menus/${idUsuario}`, menu, {
      headers: this.getHeaders()
    });
  }

  /**
   * Edita un menú existente.
   * @param id ID del menú a editar
   * @param menu Objeto con los datos actualizados del menú (debe incluir el ID)
   * @returns Observable con la respuesta de la API
   */
  editarMenu(id: number, menu: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/menu/${id}`, menu, {
      headers: this.getHeaders()
    });
  }

  /**
   * Elimina un menú por su ID.
   * @param idMenu ID del menú a eliminar
   * @returns Observable con la respuesta de la API
   */
  borrarMenu(idMenu: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/menu/${idMenu}`, {
      headers: this.getHeaders()
    });
  }
}
