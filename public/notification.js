const API_URL_PREFIX = 'https://myanmarexchangerateapi.onrender.com/currency/all/latest';

const fmtDateTime = (d) => {
    try{
        return new Date(d).toLocaleDateString("en-GB", { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',  hour12: true, timeZone: 'Asia/Yangon' })
    } catch (error) {
        console.error("fmtDate error:", error);
        return "";
    }
};
self.addEventListener("install", (event) => {
    console.log("Notification Installed");
    self.skipWaiting();

});


self.addEventListener("activate", (event) => {
    console.log("Notification activated");
    event.waitUntil(self.clients.claim()); // take control immediately

    event.waitUntil(fetchLatestCurrencyRate(API_URL_PREFIX));
});

self.addEventListener("periodicsync", (event) => {
    if (event.tag === "get-latest-currency") {
        console.log("Periodic sync triggered");
        event.waitUntil(fetchLatestCurrencyRate(API_URL_PREFIX));
    }
});



async function fetchLatestCurrencyRate(url) {
    try {
        const response = await fetch(url, {
            headers: {
                'Cache-Control': 'max-age=3600, stale-while-revalidate=86400', // Cache for 1 hour, revalidate in background for 1 day
            },
        });

        if (!response.ok) {
            throw new Error(`Network response was not ok: ${response.statusText}`);
        }

        const responseData = await response.json();

        const data = responseData.data || [];

        for (let i = 0; i < data.length; i++) {
            const item = data[i];

            const title = `${item.currencyIcon} ${item.currencyName} (${item.currencyCode})`;
            const body = `Buy: ${item.buyRate}
Sell: ${item.sellRate}
Uploaded: ${fmtDateTime(item.uploadedDate)}`;

            self.registration.showNotification(title, {
                body: body,
                tag: item.currencyCode
            });
        }

    } catch (error) {
        console.error('Fetch error:', error);
    }
}
