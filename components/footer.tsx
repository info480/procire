'use client';

import { Mail, Phone, MapPin } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getTranslations, type Locale } from '@/lib/i18n';

export function Footer() {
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
		<footer className='bg-primary text-primary-foreground'>
			<div className='container mx-auto px-4 py-12'>
				<div className='grid grid-cols-1 md:grid-cols-4 gap-8 mb-8'>
					{/* Company Info */}
					<div className='md:col-span-2'>
						<h3 className='text-2xl font-bold mb-4'>PROCIRE</h3>
						<p className='text-primary-foreground/80 mb-4 leading-relaxed'>
							{t.footer.description}
						</p>
						<div className='space-y-2'>
							<div className='flex items-center gap-2 text-primary-foreground/80'>
								<MapPin className='h-4 w-4' />
								<span>Laval, Québec</span>
							</div>
							<div className='flex items-center gap-2 text-primary-foreground/80'>
								<Phone className='h-4 w-4' />
								<span>438-304-0813</span>
							</div>
							<div className='flex items-center gap-2 text-primary-foreground/80'>
								<Mail className='h-4 w-4' />
								<span>info@procire.ca</span>
							</div>
						</div>
					</div>

					{/* Services */}
					<div>
						<h4 className='font-semibold mb-4'>{t.footer.services}</h4>
						<ul className='space-y-2'>
							<li>
								<button
									onClick={() => scrollToSection('services')}
									className='text-primary-foreground/80 hover:text-primary-foreground transition-colors'
								>
									{t.services.regular.title}
								</button>
							</li>
							<li>
								<button
									onClick={() => scrollToSection('services')}
									className='text-primary-foreground/80 hover:text-primary-foreground transition-colors'
								>
									{t.services.floor.title}
								</button>
							</li>
							<li>
								<button
									onClick={() => scrollToSection('services')}
									className='text-primary-foreground/80 hover:text-primary-foreground transition-colors'
								>
									{t.services.windows.title}
								</button>
							</li>
						</ul>
					</div>

					{/* Company */}
					<div>
						<h4 className='font-semibold mb-4'>{t.footer.company}</h4>
						<ul className='space-y-2'>
							<li>
								<button
									onClick={() => scrollToSection('about')}
									className='text-primary-foreground/80 hover:text-primary-foreground transition-colors'
								>
									{t.nav.about}
								</button>
							</li>
							<li>
								<button
									onClick={() => scrollToSection('services')}
									className='text-primary-foreground/80 hover:text-primary-foreground transition-colors'
								>
									{t.nav.services}
								</button>
							</li>
							<li>
								<button
									onClick={() => scrollToSection('quote')}
									className='text-primary-foreground/80 hover:text-primary-foreground transition-colors'
								>
									{t.nav.quote}
								</button>
							</li>
						</ul>
					</div>
				</div>

				<div className='border-t border-primary-foreground/20 pt-8 text-center text-primary-foreground/60'>
					<p>
						© {new Date().getFullYear()} PROCIRE. {t.footer.rights}
					</p>
				</div>
			</div>
		</footer>
	);
}
