import AsyncStorage from '@react-native-async-storage/async-storage';

class AuthStorage {
    constructor(namespace = 'auth'){
        this.namespace = namespace;
    }

    async setAccessToken(accessToken) {
        const rawProducts = await AsyncStorage.setItem(`${this.namespace}:token`, accessToken);
    }

    async getAccessToken() {
        const rawToken = await AsyncStorage.getItem(`${this.namespace}:token`);
        return rawToken;
    }

    async removeAccessToken() {
        await AsyncStorage.removeItem(`${this.namespace}:token`)
    }
}

export default AuthStorage;