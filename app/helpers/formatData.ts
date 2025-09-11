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

export const reformatDateAsString = (date: string | Date): string | null => {
    try {
        const parsedDate = new Date(date);

        if (isNaN(parsedDate.getTime())) {
            throw new Error("Invalid date input");
        }

        const sliceDate = parsedDate
            .toLocaleDateString("en-GB", {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                timeZone: 'Asia/Yangon',
            })
            .split("/");

        const reformatDate = `${sliceDate[2]}-${sliceDate[1]}-${sliceDate[0]}`;
        return reformatDate;

    } catch (error) {
        console.error("Failed to reformat date:", error);
        return null;
    }
};


export const getOneMonthBeforeFromToday = (): Date | null => {
    try {
        const today = new Date();
        const oneMonthAgo = new Date(today);
        oneMonthAgo.setMonth(today.getMonth() - 1);

        return oneMonthAgo;
    } catch (error) {
        console.error("Failed to get date:", error);
        return null;
    }
};

export const getTodayDate = (): Date | null => {
    try {
        const today = new Date();
        return today;
    } catch (error) {
        console.error("Failed to get date:", error);
        return null;
    }
};



export const getOneMonthAfterFromToday = (): Date | null => {
    try {
        const today = new Date();
        const oneMonthAfter = new Date(today);
        oneMonthAfter.setMonth(today.getMonth() + 1);

        return oneMonthAfter;
    } catch (error) {
        console.error("Failed to get date:", error);
        return null;
    }
};


export const pickSixElement = (arr: any[], reverse = false) => {
    try{
        if (!arr || arr.length === 0) {
            return []
        };

        const itemList = reverse ? arr.toReversed() : arr;

        if (arr.length <= 6) {
            return itemList;
        }


        const first = itemList[0];
        const last = itemList[itemList.length - 1];

        // Pick 4 middle values spread out
        const step = Math.floor(itemList.length / 6);
        const mids = [itemList[step], itemList[step * 2], itemList[step * 3], itemList[step * 4], itemList[step * 5]];

        return [first, ...mids, last];
    } catch (error) {
        console.error("Failed to get date:", error);
        return [arr[0], arr[1], arr[2], arr[3],arr[4], arr[5], arr[6]];
    }

};


export const reverseArray = (arr: any[]) => {
    try {
        if (!Array.isArray(arr)) return [];
        return [...arr].reverse();
    } catch (error) {
        console.error("Error reversing array:", error);
        if (Array.isArray(arr)){
            return arr
        }
        return [];
    }
};
