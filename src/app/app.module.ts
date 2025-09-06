import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { UsuarioModule } from './usuario/usuario.module';
import { RecetaModule } from './receta/receta.module';
import { IngredienteModule } from './ingrediente/ingrediente.module';
import { RecetaIngredienteModule } from './receta-ingrediente/receta-ingrediente.module';
import { MenuModule } from './menu/menu.module';
import { Proveedor } from './proveedor/proveedor';
import { ProveedorModule } from './proveedor/proveedor.module';
import { ProveedorIngredienteComponent } from './proveedor-ingrediente/proveedor-ingrediente.component';
import { ReportesModule } from './reportes/reportes.module';
import { RestauranteModule } from './restaurante/restaurante.module';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    UsuarioModule,
    RecetaModule,
    MenuModule,
    IngredienteModule,
    RecetaIngredienteModule,
    ProveedorModule,
    ReportesModule,
    RestauranteModule,
    ToastrModule.forRoot({
      timeOut: 7000,
      positionClass: 'toast-bottom-right',
      preventDuplicates: true,
    }),
    BrowserAnimationsModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
