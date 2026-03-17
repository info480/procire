import type React from 'react';
import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import { Suspense } from 'react';
import Script from 'next/script'

export const metadata: Metadata = {
	title: "PROCIRE - Services professionnels d'entretien ménager au Canada",
	description:
		"PROCIRE offre des services d'entretien ménager de qualité supérieure pour les entreprises et résidences au Canada. Entretien régulier, décapage de plancher, lavage de vitres, tapis et pression.",
	keywords:
		'entretien ménager, nettoyage commercial, décapage plancher, lavage vitres, nettoyage tapis, lavage pression, Canada, PROCIRE',
	generator: 'v0.app',
	openGraph: {
		title: "PROCIRE - Services professionnels d'entretien ménager",
		description: "Services d'entretien ménager de qualité supérieure au Canada",
		type: 'website',
	},
	icons: {
		icon: '/procire.png',
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='fr'>
			      <head>
			        {/* Google tag (gtag.js) */}
			        <Script 
			          src="https://www.googletagmanager.com/gtag/js?id=AW-18020802091" 
			          strategy="afterInteractive" 
			          async
			        />
			        <Script id="gtag-init" strategy="afterInteractive">
			          {`
			            window.dataLayer = window.dataLayer || [];
			            function gtag(){dataLayer.push(arguments);}
			            gtag('js', new Date());
			            gtag('config', 'AW-18020802091');
			          `}
			        </Script>
			      </head>
			<body
				className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}
			>
				<Suspense>
					{children}
					<Analytics />
				</Suspense>
			</body>
		</html>
	);
}
