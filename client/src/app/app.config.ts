import { ApplicationConfig, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { routes } from './app.routes';
import {
  leaveTypeFeatureKey,
  leaveTypeReducer
} from './store/leave-type/reducer/leave-type.reducer';
import {
  leaveRequestFeatureKey,
  leaveRequestReducer
} from './store/leave-request/reducer/leave-request.reducer';
import { LeaveTypeEffects } from './store/leave-type/effects/leave-type.effects';
import { LeaveRequestEffects } from './store/leave-request/effects/leave-request.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideAnimations(),
    provideStore({
      [leaveTypeFeatureKey]: leaveTypeReducer,
      [leaveRequestFeatureKey]: leaveRequestReducer
    }),
    provideEffects(LeaveTypeEffects, LeaveRequestEffects),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() })
  ]
};
