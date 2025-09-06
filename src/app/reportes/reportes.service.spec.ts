import { TestBed } from '@angular/core/testing';
import { ReportesService } from './reportes.service';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { IngredienteProveedorHistorial } from './ingrediente-proveedor-historial';
import { environment } from '../../environments/environment';

describe('Service: Reportes', () => {
  let service: ReportesService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ReportesService],
    });

    service = TestBed.inject(ReportesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // asegura que no queden solicitudes HTTP pendientes
  });

  // Servicio se crea correctamente
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // Obtener historial de precios correctamente
  it('should fetch historial precios', () => {
    const mockResponse: IngredienteProveedorHistorial[] = [
      {
        fecha: new Date('2025-09-05'),
        precio: 10,
        ingrediente_proveedor: null,
      },
    ];

    service.darHistorialPrecios().subscribe((res) => {
      expect(res.length).toBe(1);
      expect(res).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(
      `${environment.apiUrl}/reporte-historial-precios`
    );
    expect(req.request.method).toBe('GET');
    // Verificar que se haya enviado el header Authorization
    expect(req.request.headers.get('Authorization')).toBe(
      `Bearer ${sessionStorage.getItem('token')}`
    );
    req.flush(mockResponse);
  });

  // Manejo de error del servidor
  it('should handle error response', () => {
    service.darHistorialPrecios().subscribe({
      next: () => fail('should have failed with 500 error'),
      error: (error) => {
        expect(error.status).toBe(500);
      },
    });

    const req = httpMock.expectOne(
      `${environment.apiUrl}/reporte-historial-precios`
    );
    req.flush('Error interno', { status: 500, statusText: 'Server Error' });
  });
});
