
import io, {Socket} from 'socket.io-client';

import {localStorage} from './localStorage';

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
        return localStorage.getString("notificationUrl") || "https://myanmarexchangerateapi.onrender.com";
    } catch (error) {
        console.error("getSocketURL error:", error);
        return "https://myanmarexchangerateapi.onrender.com";
    }
}



export const socket = (): Socket | null => {
    try {
        const socketURL = getSocketURL();
        return io(socketURL);
    } catch (error) {
        console.error("Failed to create socket:", error);
        return null;
    }
};
