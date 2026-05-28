import * as Securestore from 'expo-secure-store'
import { STORAGE_KEYS } from '../constants/storageKeys'

export const saveToken = async (token: string) => {
    await Securestore.setItemAsync(STORAGE_KEYS.ACCESS_TOKEN, token)
} 

export const getToken = async () => {
    return await Securestore.getItemAsync(STORAGE_KEYS.ACCESS_TOKEN)
}

export const removeToken = async () => {
    await Securestore.deleteItemAsync(STORAGE_KEYS.ACCESS_TOKEN)
}

