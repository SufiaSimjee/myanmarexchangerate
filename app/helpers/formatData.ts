export const fmtMMK = (n: number) => {
    try{
        return `${n.toLocaleString()} MMK`
    } catch (error) {
        console.error("fmtMMK error:", error);
        return `${n} MMK`;
    }
};
export const fmtDate = (d: string | Date) => {
    try{
        return new Date(d).toLocaleDateString("en-GB", { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'Asia/Yangon' })
    } catch (error) {
        console.error("fmtDate error:", error);
        return "";
    }
};

export const fmtDateTime = (d: string | Date) => {
    try{
        return new Date(d).toLocaleDateString("en-GB", { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',  hour12: true, timeZone: 'Asia/Yangon' })
    } catch (error) {
        console.error("fmtDate error:", error);
        return "";
    }
};

export const fmtTime = (d: string | Date) => {
    try{
        const yangonTime = new Date(d).toLocaleTimeString("en-US", {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
            timeZone: 'Asia/Yangon'
        });
        return yangonTime;
    }  catch (error) {
        console.error("fmtTime error:", error);
        return "";
    }
}