
import io from 'socket.io-client';
import {localStorage} from './localStorage'

export const setSocketURL= (url:string)=>{
    try{
        localStorage.set("notificationUrl", url)
        return localStorage.getString("notificationUrl");
    } catch (error) {
        console.error("setSocketURL error:", error);
        return null;
    }
}

export const getSocketURL=()=>{
    try{
        const url = localStorage.getString("notificationUrl") || "https://myanmarexchangerateapi.onrender.com";
        return url;
    } catch (error) {
        console.error("getSocketURL error:", error);
        return "https://myanmarexchangerateapi.onrender.com";
    }
}

const socketURL: string = getSocketURL();

export const socket = (): object | null => {
    try {
        const socketURL = getSocketURL();
        return io(socketURL);
    } catch (error) {
        console.error("Failed to create socket:", error);
        return null;
    }
};
export default socket;