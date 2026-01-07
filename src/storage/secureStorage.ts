import * as Keychain from 'react-native-keychain';

// Store any value securely with a custom key
async function storeToKeychain(key: string, value: string) {
    try {
        if (!key || !value) return;
        await Keychain.setGenericPassword(
            key,
            value,
            {
                accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY_OR_DEVICE_PASSCODE,
                service: key,
            }
        );
    } catch (err) {
        console.log('Error storing to Keychain', err);
    }
}

// Get any value by key
async function getFromKeychain(key: string) {
    try {
        const credentials = await Keychain.getGenericPassword({
            service: key,
            authenticationPrompt: {
                title: 'Authenticate',
            },
            accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY_OR_DEVICE_PASSCODE,
        });

        if (credentials) {
            return credentials.password;;
        }
    } catch (err) {
        console.log('Error getting from Keychain', err);
    }
}

// Clear all keys
async function clearKeychainKey(key: string) {
    try {
        const credentials = await Keychain.getAllGenericPasswordServices();
        for (const credential of credentials) {
            await Keychain.resetGenericPassword({ service: credential });
        }
    } catch (err) {
        console.log('Error clearing Keychain key', err);
    }
}

enum KeychainKeys {
    TOKEN = 'token',
}

const SecureStorage = {
    KeychainKeys,
    storeToKeychain,
    getFromKeychain,
    clearKeychainKey,
};

export default SecureStorage;
