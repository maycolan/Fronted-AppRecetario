import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-encabezado',
  templateUrl: './encabezado.component.html',
  styleUrls: ['./encabezado.component.css']
})
export class EncabezadoComponent {
  activeLink: string = '';
  rol: string | null = null;

  constructor(private router: Router) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        const seg = event.urlAfterRedirects.split('?')[0].split('/').filter(Boolean);
        // seg[0] = 'restaurantes' | 'recetas' | 'ingredientes' | ...
        // Si estamos dentro de /restaurantes/:id/xxx, el "tab" activo es seg[2]
        if (seg[0] === 'restaurantes' && seg[1]) {
          this.activeLink = seg[2] || 'restaurantes'; // cuando estás en detalle, seg[2] podría ser 'detalle'
        } else {
          this.activeLink = seg[0] || '';
        }
      });
  }

  ngOnInit() {
    this.rol = sessionStorage.getItem('rol');
  }

  private getCurrentRestauranteId(): string | null {
    const seg = this.router.url.split('?')[0].split('/').filter(Boolean);
    return seg[0] === 'restaurantes' && seg[1] ? seg[1] : null;
  }

  setActive(link: string) {
    this.activeLink = link;

    // Salir → login
    if (!link) {
      this.router.navigate(['/']);
      return;
    }

    // Ir al listado de restaurantes SIEMPRE sin id
    if (link === 'restaurantes') {
      this.router.navigate(['/restaurantes']);
      return;
    }

    // Si ya estás dentro de un restaurante, navega con su id
    const rid = this.getCurrentRestauranteId();
    if (rid) {
      this.router.navigate(['/restaurantes', rid, link]);
    } else {
      this.router.navigate(['/restaurantes']);
    }
  }
}
