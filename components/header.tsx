'use client';

import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { LanguageSwitcher } from './language-switcher';
import { getTranslations, type Locale } from '@/lib/i18n';

export function Header() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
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
			setIsMenuOpen(false);
		}
	};

	return (
		<header className='fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border'>
			<div className='container mx-auto px-4'>
				<div className='flex items-center justify-between h-16'>
					{/* Logo */}
					<button
						onClick={() => scrollToSection('hero')}
						className='flex items-center gap-2 group focus:outline-none'
						style={{ height: '40px' }}
						aria-label='Go to home'
					>
						<img
							src='/procire_nettoyage.png'
							alt='PROCIRE'
							className='h-60 w-auto object-contain transition-transform duration-300 group-hover:scale-105'
							style={{ maxHeight: '110px' }}
						/>
					</button>

					{/* Desktop Navigation */}
					<nav className='hidden md:flex items-center gap-8'>
						<button
							onClick={() => scrollToSection('hero')}
							className='text-foreground hover:text-primary transition-colors'
						>
							{t.nav.home}
						</button>
						<button
							onClick={() => scrollToSection('services')}
							className='text-foreground hover:text-primary transition-colors'
						>
							{t.nav.services}
						</button>
						<button
							onClick={() => scrollToSection('about')}
							className='text-foreground hover:text-primary transition-colors'
						>
							{t.nav.about}
						</button>
						<button
							onClick={() => scrollToSection('quote')}
							className='text-foreground hover:text-primary transition-colors'
						>
							{t.nav.quote}
						</button>
						<LanguageSwitcher />
						<Button
							onClick={() => scrollToSection('quote')}
							className=' hover:bg-accent/90'
						>
							{t.hero.cta}
						</Button>
					</nav>

					{/* Mobile Menu Button */}
					<div className='flex items-center gap-2 md:hidden'>
						<LanguageSwitcher />
						<Button
							variant='ghost'
							size='icon'
							onClick={() => setIsMenuOpen(!isMenuOpen)}
							aria-label='Toggle menu'
						>
							{isMenuOpen ? (
								<X className='h-6 w-6' />
							) : (
								<Menu className='h-6 w-6' />
							)}
						</Button>
					</div>
				</div>

				{/* Mobile Navigation */}
				{isMenuOpen && (
					<nav className='md:hidden py-4 border-t border-border animate-in slide-in-from-top-2'>
						<div className='flex flex-col gap-4'>
							<button
								onClick={() => scrollToSection('hero')}
								className='text-left text-foreground hover:text-primary transition-colors py-2'
							>
								{t.nav.home}
							</button>
							<button
								onClick={() => scrollToSection('services')}
								className='text-left text-foreground hover:text-primary transition-colors py-2'
							>
								{t.nav.services}
							</button>
							<button
								onClick={() => scrollToSection('about')}
								className='text-left text-foreground hover:text-primary transition-colors py-2'
							>
								{t.nav.about}
							</button>
							<button
								onClick={() => scrollToSection('quote')}
								className='text-left text-foreground hover:text-primary transition-colors py-2'
							>
								{t.nav.quote}
							</button>
							<Button
								onClick={() => scrollToSection('quote')}
								className=' hover:bg-accent/90 w-full'
							>
								{t.hero.cta}
							</Button>
						</div>
					</nav>
				)}
			</div>
		</header>
	);
}
