import { combineReducers } from 'redux';

import auth from './auth';
import ui from './ui';
import plot from './plot';
import transaction from './transaction';
import role from './role';
import admin from './admin';
import permission from './permission';
import request from './request';
import adminTab from './adminTab';






import { api } from '@llh/_shared/api/app.api';

export default combineReducers({
    [api.reducerPath]: api.reducer,
    auth,
    ui,
    plot,
    transaction,
    role,
    admin,
    permission,
    request,
    adminTab
});
