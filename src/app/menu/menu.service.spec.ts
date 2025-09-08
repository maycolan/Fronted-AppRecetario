import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { MenuService } from './menu.service';
import { HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';

describe('MenuService', () => {
  let service: MenuService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    sessionStorage.setItem('token', 'FAKE_TOKEN');
    sessionStorage.setItem('idUsuario', '123');

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [MenuService]
    });

    service = TestBed.inject(MenuService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    sessionStorage.clear();
  });

  const expectedHeaders = new HttpHeaders({
    Authorization: 'Bearer FAKE_TOKEN'
  });

  it('debería crearse el servicio', () => {
    expect(service).toBeTruthy();
  });

  it('darMenus debería hacer GET a /menus con headers', () => {
    service.darMenus().subscribe();
    const req = httpMock.expectOne(`${environment.apiUrl}/menus`);
    expect(req.request.method).toBe('GET');
    expect(req.request.headers.get('Authorization')).toBe(expectedHeaders.get('Authorization'));
    req.flush({ menus: [] });
  });

  it('crearMenuConFoto debería hacer POST a /menus con FormData y headers', () => {
    const formData = new FormData();
    formData.append('nombre', 'Menú Test');

    service.crearMenuConFoto(formData).subscribe();
    const req = httpMock.expectOne(`${environment.apiUrl}/menus`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body instanceof FormData).toBeTrue();
    expect(req.request.headers.get('Authorization')).toBe(expectedHeaders.get('Authorization'));
    req.flush({});
  });

  it('darMenu debería hacer GET a /menu/:id con headers', () => {
    service.darMenu(10).subscribe();
    const req = httpMock.expectOne(`${environment.apiUrl}/menu/10`);
    expect(req.request.method).toBe('GET');
    expect(req.request.headers.get('Authorization')).toBe(expectedHeaders.get('Authorization'));
    req.flush({ id: 10, nombre: 'Test' });
  });

  it('crearMenu debería hacer POST a /menus/:idUsuario con headers', () => {
    const menu = { nombre: 'Nuevo' };

    service.crearMenu(menu).subscribe();
    const req = httpMock.expectOne(`${environment.apiUrl}/menus/123`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(menu);
    expect(req.request.headers.get('Authorization')).toBe(expectedHeaders.get('Authorization'));
    req.flush({});
  });

  it('editarMenu debería hacer PUT a /menu/:id con headers', () => {
    const menu = { id: 5, nombre: 'Editado' };

    service.editarMenu(5, menu).subscribe();
    const req = httpMock.expectOne(`${environment.apiUrl}/menu/5`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(menu);
    expect(req.request.headers.get('Authorization')).toBe(expectedHeaders.get('Authorization'));
    req.flush({});
  });

  it('borrarMenu debería hacer DELETE a /menu/:id con headers', () => {
    service.borrarMenu(8).subscribe();
    const req = httpMock.expectOne(`${environment.apiUrl}/menu/8`);
    expect(req.request.method).toBe('DELETE');
    expect(req.request.headers.get('Authorization')).toBe(expectedHeaders.get('Authorization'));
    req.flush({});
  });
});
