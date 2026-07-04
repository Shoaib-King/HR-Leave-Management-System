import { Routes } from '@angular/router';
import { LeaveTypeListComponent } from './modules/leave-type/leave-type-list/leave-type-list.component';
import { LeaveRequestListComponent } from './modules/leave-request/leave-request-list/leave-request-list.component';
import { LeaveBalanceListComponent } from './modules/leave-balance/leave-balance-list/leave-balance-list.component';
import { LeaveSettlementListComponent } from './modules/leave-settlement/leave-settlement-list/leave-settlement-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'leave-types', pathMatch: 'full' },
  { path: 'leave-types', component: LeaveTypeListComponent },
  { path: 'leave-requests', component: LeaveRequestListComponent },
  { path: 'leave-balances', component: LeaveBalanceListComponent },
  { path: 'leave-settlements', component: LeaveSettlementListComponent },
  { path: '**', redirectTo: 'leave-types' }
];
