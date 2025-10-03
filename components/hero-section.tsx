'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getTranslations, type Locale } from '@/lib/i18n';

export function HeroSection() {
	const [locale, setLocale] = useState<Locale>('fr');
	const t = getTranslations(locale);

	useEffect(() => {
		const handleLocaleChange = (e: CustomEvent) => {
			setLocale(e.detail);
		};
		window.addEventListener(
			'localeChange',
			handleLocaleChange as EventListener
		);
		return () =>
			window.removeEventListener(
				'localeChange',
				handleLocaleChange as EventListener
			);
	}, []);

	const scrollToSection = (id: string) => {
		const element = document.getElementById(id);
		if (element) {
			element.scrollIntoView({ behavior: 'smooth' });
		}
	};

	return (
		<section
			id='hero'
			className='relative min-h-screen flex items-center justify-center overflow-hidden pt-16'
		>
			{/* Background Image with Overlay */}
			<div className='absolute inset-0 z-0'>
				<img
					src='/professional-cleaning-service-team-working-in-mode.jpg'
					alt='PROCIRE cleaning services'
					className='w-full h-full object-cover'
				/>
				<div className='absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/85 to-secondary/90' />
			</div>

			{/* Content */}
			<div className='container mx-auto px-4 relative z-10'>
				<div className='max-w-4xl mx-auto text-center animate-in fade-in slide-in-from-bottom-4 duration-1000'>
					<div className='inline-flex items-center gap-2 bg-background/10 backdrop-blur-sm text-primary-foreground px-4 py-2 rounded-full mb-6 animate-in fade-in slide-in-from-top-2 duration-700'>
						<Sparkles className='h-4 w-4' />
						<span className='text-sm font-medium'>
							Services professionnels au Canada
						</span>
					</div>

					<h1 className='text-5xl md:text-7xl font-bold text-primary-foreground mb-6 text-balance leading-tight'>
						{t.hero.title}
					</h1>

					<p className='text-xl md:text-2xl text-primary-foreground/90 mb-4 text-balance'>
						{t.hero.subtitle}
					</p>

					<p className='text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto text-pretty leading-relaxed'>
						{t.hero.description}
					</p>

					<div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
						<Button
							size='lg'
							onClick={() => scrollToSection('quote')}
							className='bg-accent hover:bg-accent/90 text-accent-foreground gap-2 text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all'
						>
							{t.hero.cta}
							<ArrowRight className='h-5 w-5' />
						</Button>
						<Button
							size='lg'
							variant='outline'
							onClick={() => scrollToSection('services')}
							className='bg-background/10 backdrop-blur-sm text-primary-foreground border-primary-foreground/30 hover:bg-background/20 text-lg px-8 py-6'
						>
							{t.hero.ctaSecondary}
						</Button>
					</div>
				</div>
			</div>

			{/* Scroll Indicator */}
			<div className='absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce'>
				<div className='w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center p-2'>
					<div className='w-1.5 h-3 bg-primary-foreground/50 rounded-full' />
				</div>
			</div>
		</section>
	);
}
