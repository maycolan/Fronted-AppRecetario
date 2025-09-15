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
        const urlPart = event.urlAfterRedirects.split('/')[1];
        this.activeLink = urlPart || '';
      });
  }

  ngOnInit() {
    this.rol = sessionStorage.getItem('rol');
  }

  setActive(link: string) {
    this.activeLink = link;

    if (link) {
      this.router.navigate(['/' + link]);
    } else {
      this.router.navigate(['/']);
    }
  }
}
