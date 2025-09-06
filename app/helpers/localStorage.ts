import { Platform } from 'react-native';
import { MMKV } from 'react-native-mmkv';

let storage: any = null;

export function getStorage() {
    // If server-side, return a dummy safe object
    if (typeof window === 'undefined') {
        return {
            getString: (_key: string) => undefined,
            set: (_key: string, _value: string) => {},
            delete: (_key: string) => {},
        };
    }

    // Native (iOS/Android)
    if (Platform.OS !== 'web') {
        if (!storage) storage = new MMKV();
        return storage;
    }

    // Web client
    if (!storage) {
        // Lazy import to ensure it runs only on client
        storage = new MMKV();
    }

    return storage;
}

// Usage
export const localStorage = getStorage();
export default localStorage;
