export function getFlagEmojiFromCurrencyCode(currencyCode: string): string {
    try{
        const map: Record<string, string> = {
            // Regional mappings
            NOK: 'NO', // Norway
            KES: 'KE', // Kenya
            NPR: 'NP', // Nepal
            LKR: 'LK', // Sri Lanka
            SAR: 'SA', // Saudi Arabia
            CAD: 'CA', // Canada
            PKR: 'PK', // Pakistan
            KWD: 'KW', // Kuwait
            KHR: 'KH', // Cambodia
            HKD: 'HK', // Hong Kong
            BDT: 'BD', // Bangladesh
            CZK: 'CZ', // Czech Republic
            PHP: 'PH', // Philippines
            IDR: 'ID', // Indonesia
            NZD: 'NZ', // New Zealand
            RUB: 'RU', // Russia
            LAK: 'LA', // Laos
            MMK: 'MM', // Myanmar
            USD: 'US',
            EUR: 'EU',
            GBP: 'GB',
            JPY: 'JP',
            INR: 'IN',
            CNY: 'CN',
            AUD: 'AU',
            SEK: 'SE', // Swedish Krona 🇸🇪
            RSD: 'RS', // Serbian Dinar 🇷🇸
            EGP: 'EG', // Egyptian Pound 🇪🇬
            CHF: 'CH', // Swiss Franc 🇨🇭
            BRL: 'BR', // Brazilian Real 🇧🇷
            DKK: 'DK', // Danish Krone 🇩🇰
            BND: 'BN', // Brunei Dollar 🇧🇳
            VND: 'VN', // Vietnamese Dong 🇻🇳
            ZAR: 'ZA', // South African Rand 🇿🇦
        };

        const countryCode = map[currencyCode.toUpperCase()];
        if (!countryCode) return '💱'; // Default emoji

        // Convert country code to regional indicator symbols
        const codePoints = [...countryCode.toUpperCase()]
            .map(c => 0x1f1e6 + c.charCodeAt(0) - 65);
        return String.fromCodePoint(...codePoints);
    } catch (error) {
        console.error(error);
        return '💱';
    }

}
