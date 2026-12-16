import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './shared/guard';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'prefix' },
  { path: '', loadChildren: () => import('./layout/layout.module').then(m => m.LayoutModule), canActivate: [AuthGuard] },
  { path: 'login', loadChildren: () => import('./login/login.module').then(m => m.LoginModule) },
  { path: 'RegistrationForm', loadChildren: () => import('./layout/Teacher Training/registrationform/registrationform.module').then(m => m.RegistrationformModule) },
  { path: 'HappinessTeacherRegistration', loadChildren: () => import('./layout/Happiness Teacher/happinessregistrationform/happinessregistrationform.module').then(m => m.HappinessregistrationformModule) },
  { path: 'HappinessTeacherRegistrationHaryana', loadChildren: () => import('./layout/Happiness Teacher/happinessregistrationharyana/happinessregistrationharyana.module').then(m => m.HappinessregistrationharyanaModule) },
  { path: 'YouthTrainingRegistration/:id', loadChildren: () => import('./layout/youthtrainingregistration/youthtrainingregistration.module').then(m => m.YouthtrainingregistrationModule) },
  { path: 'MobilizeStudentRegistration/:id', loadChildren: () => import('./layout/mobilizeregistration/mobilizeregistration.module').then(m => m.MobilizeregistrationModule) },
  { path: 'DataSync', loadChildren: () => import('./datasync/datasync.module').then(m => m.DatasyncModule) },
  { path: 'CompetencyWiseQuestions', loadChildren: () => import('./competencywisequestion/competencywisequestion.module').then(m => m.CompetencywisequestionModule) },
  { path: 'DSFeedback', loadChildren: () => import('./dsfeedback/dsfeedback.module').then(m => m.DsfeedbackModule) },
  { path: 'SetWiseQuestionList', loadChildren: () => import('./setwisequestionlist/setwisequestionlist.module').then(m => m.SetwisequestionlistModule) },
  { path: 'IDIDownloadCertificate/:id/:id1', loadChildren: () => import('./CertificateDownload/idicertificate/idicertificate.module').then(m => m.IdicertificateModule) },
  { path: 'DownloadCertificate/:id/:id1', loadChildren: () => import('./CertificateDownload/studentcertificate/studentcertificate.module').then(m => m.StudentcertificateModule) },
  { path: 'CertificateSearch', loadChildren: () => import('./CertificateDownload/certificatesearch/certificatesearch.module').then(m => m.CertificatesearchModule) },
  { path: 'TeacherWorkshopFeedback', loadChildren: () => import('./layout/Teacher Workshop/teacherworkshopfeedback/teacherworkshopfeedback.module').then(m => m.TeacherworkshopfeedbackModule) },
  { path: 'ParentsOrientationSession/:id', loadChildren: () => import('./layout/parentsorientationsession/parentsorientationsession.module').then(m => m.ParentsorientationsessionModule) },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
  providers: [AuthGuard]
})
export class AppRoutingModule { }
