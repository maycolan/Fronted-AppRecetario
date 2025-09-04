import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListarReportesComponent } from './listar-reportes/listar-reportes.component';
import { EncabezadoAppModule } from '../encabezado-app/encabezado-app.module';
import { FormsModule } from '@angular/forms';
@NgModule({
  imports: [CommonModule, EncabezadoAppModule, FormsModule],
  declarations: [ListarReportesComponent],
})
export class ReportesModule {}
