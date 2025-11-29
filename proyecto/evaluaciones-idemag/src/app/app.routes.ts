import { Routes } from '@angular/router';

import { PublicLayoutComponent } from '../component/layouts/public-layout/public-layout.component';
import { PrivateLayoutComponent } from '../component/layouts/private-layout/private-layout.component';

import { HomeComponent } from '../pages/home/home.component';
import { LoginComponent } from '../pages/login/login.component';
import { RegistroComponent } from '../pages/registro/registro.component';
import { ForgotPasswordComponent } from '../pages/forgot-password/forgot-password.component';
import { VerifyCodeComponent } from '../pages/verify-code/verify-code.component';
import { RestablecerPasswordComponent } from '../pages/restablecer-password/restablecer-password.component';

import { DashboardComponent } from '../pages/dashboard/dashboard.component';
import { CrearEvaluacionComponent } from '../pages/crear-evaluacion/crear-evaluacion.component';
import { ReportesComponent } from '../pages/reportes/reportes.component';
import { MisEvaluacionesComponent } from '../pages/mis-evaluaciones/mis-evaluaciones.component';
import { ResolverEvaluacionComponent } from '../pages/resolver-evaluacion/resolver-evaluacion.component';
import { PerfilComponent } from '../pages/perfil/perfil.component';
import { ConfiguracionComponent } from '../pages/configuracion/configuracion.component';

export const routes: Routes = [

  // --- RUTAS PÚBLICAS ---
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'login', component: LoginComponent },
      { path: 'registro', component: RegistroComponent },
      { path: 'forgot-password', component: ForgotPasswordComponent },
      { path: 'verify-code', component: VerifyCodeComponent },
      { path: 'restablecer-password', component: RestablecerPasswordComponent },
    ]
  },

  // --- RUTAS PRIVADAS ---
  {
    path: '',
    component: PrivateLayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'crear-evaluacion', component: CrearEvaluacionComponent },
      { path: 'reportes', component: ReportesComponent },
      { path: 'mis-evaluaciones',component: MisEvaluacionesComponent},
      { path: 'resolver-evaluacion', component: ResolverEvaluacionComponent},
      { path: 'perfil', component: PerfilComponent},
      { path: 'configuracion', component: ConfiguracionComponent}
    ]
  },

];
