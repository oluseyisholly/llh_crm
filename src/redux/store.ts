import { FLUSH, PAUSE, PERSIST, persistReducer, persistStore, PURGE, REGISTER } from 'redux-persist';
import appReducer from './slices';
import { AnyAction, ConfigureStoreOptions, configureStore } from '@reduxjs/toolkit';
import { logout } from './slices/auth';
import { api } from '@llh/_shared/api/app.api';
import { appMiddleware } from '@llh/services/ui';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';

const createNoopStorage = () => {
    return {
        getItem(_key: string) {
            return Promise.resolve(null);
        },
        setItem(_key: string, value: unknown) {
            return Promise.resolve(value);
        },
        removeItem(_key: string) {
            return Promise.resolve();
        }
    };
};

const createPersistStorage = () => {
    if (typeof window === 'undefined') return createNoopStorage();

    return {
        getItem(key: string) {
            return Promise.resolve(window.localStorage.getItem(key));
        },
        setItem(key: string, value: unknown) {
            window.localStorage.setItem(key, value as string);
            return Promise.resolve(value);
        },
        removeItem(key: string) {
            window.localStorage.removeItem(key);
            return Promise.resolve();
        }
    };
};

const storage = createPersistStorage();

const persistConfig = {
    key: 'root',
    storage,
    whitelist: ['auth', 'plot', 'admin', 'role', 'permission', 'request', 'adminTab']
};

export const persistedReducer = persistReducer(persistConfig, appReducer);

const rootReducer = (state: ReturnType<typeof persistedReducer> | undefined, action: AnyAction) => {
    if (action.type === logout.type) {
        // return persistReducer(undefined as any, action as any);
    }
    return persistedReducer(state, action);
};

const createStore = (options?: ConfigureStoreOptions['preloadedState'] | undefined) =>
    configureStore({
        reducer: rootReducer,
        devTools: process.env.NODE_ENV !== 'production',
        middleware: (getDefaultMiddle) =>
            getDefaultMiddle({
                serializableCheck: {
                    ignoredActions: [FLUSH, PURGE, PAUSE, PERSIST, REGISTER]
                }
            }).concat([api.middleware, appMiddleware] as any),
        ...options
    });

export const store = createStore();
export const persistor = persistStore(store);

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export type AppStore = ReturnType<typeof createStore>;
