import { ScrollViewStyleReset } from 'expo-router/html';
import React, { PropsWithChildren } from 'react';

// This file is web-only and used to configure the root HTML for every
// web page during static rendering.
// The contents of this function only run in Node.js environments and
// do not have access to the DOM or browser APIs.
export default function Root({ children }: PropsWithChildren) {
    return (
        <html lang="en">
        <head>
            <title>Pout Zay (Myanmar Currency Exchange Rates - USD, THB & More)</title>
            <meta name="description"
                  content="Get the latest currency exchange rates in Myanmar. Updated USD, Thai Baht (THB), KBZ Bank, market, and other foreign currencies against Myanmar Kyat (MMK) daily."/>
            <meta name="keywords"
                  content="Myanmar currency exchange, USD to MMK, THB to MMK, KBZ Bank exchange rate, market exchange rate, Central Bank of Myanmar rates, daily currency rates, foreign exchange Myanmar, currency converter MMK"/>
            <meta name="author" content="Poutzay"/>
            <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no"/>
            <meta name="robots" content="index, follow"/>
            <meta httpEquiv="Content-Type" content="text/html; charset=UTF-8"/>


            <meta property="og:title" content="Myanmar Currency Exchange Rates - USD, THB & More"/>
            <meta property="og:description"
                  content="Up-to-date exchange rates for USD, Thai Baht, KBZ Bank, market, and other currencies in Myanmar Kyat. Track daily foreign exchange rates easily."/>
            <meta property="og:type" content="website"/>
            <meta property="og:image" content="/favicon.ico"/>
            <meta property="og:url" content="https://poutzay.netlify.app/"/>
            <meta property="og:site_name" content="Pout Zay"/>

            <link rel="icon" href="/favicon.ico"/>

            <meta name="mobile-web-app-capable" content="yes"/>
            <meta name="mobile-web-app-status-bar-style" content="black-translucent"/>
            <meta name="mobile-web-app-title" content="Pout Zay"/>

        </head>
        <body>{children}</body>
        </html>
    );
}
