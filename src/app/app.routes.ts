import { Routes } from '@angular/router';
import { Home } from './home/home';
import { TenderStatusList } from './tender-status/tender-status-list/tender-status-list';
import { TenderStatusCreate } from './tender-status/tender-status-create/tender-status-create';
import { TenderStatusUpdate } from './tender-status/tender-status-update/tender-status-update';
import { TenderList } from './tender/tender-list/tender-list';
import { TenderCreate } from './tender/tender-create/tender-create';
import { TenderUpdate } from './tender/tender-update/tender-update';
import { TenderDocumentList } from './tender-documents/tender-document-list/tender-document-list';
import { TenderDocumentCreate } from './tender-documents/tender-document-create/tender-document-create';
import { TenderDocumentUpdate } from './tender-documents/tender-document-update/tender-document-update';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Home },

    // Microservice TenderFlow
    { path: 'status', component: TenderStatusList },
    { path: 'status/create', component: TenderStatusCreate },
    { path: 'status/edit/:id', component: TenderStatusUpdate },

    { path: 'tender', component: TenderList },
    { path: 'tender/create', component: TenderCreate },
    { path: 'tender/edit/:id', component: TenderUpdate },

    { path: 'documents', component: TenderDocumentList },
    { path: 'documents/create', component: TenderDocumentCreate },
    { path: 'documents/edit/:id', component: TenderDocumentUpdate },

    // Microservice Users        -> /users, /roles, /profiles          (à créer)
    // Microservice Notifications -> /notifications, /alerts, /messages (à créer)
    // Autres                     -> /reports, /settings, /profile      (à créer)

    // Les liens de la navbar vers des modules pas encore créés retombent sur l'accueil
    { path: '**', redirectTo: 'home' },
];
