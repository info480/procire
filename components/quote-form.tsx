'use client';

import type React from 'react';

import { Button } from '@/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { useState, useEffect } from 'react';
import { getTranslations, type Locale } from '@/lib/i18n';
import { Send } from 'lucide-react';
import emailjs from '@emailjs/browser';

export function QuoteForm() {
	const [locale, setLocale] = useState<Locale>('fr');
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [submitStatus, setSubmitStatus] = useState<
		'idle' | 'success' | 'error'
	>('idle');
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

	const [formData, setFormData] = useState({
		firstName: '',
		lastName: '',
		company: '',
		email: '',
		phone: '',
		services: [] as string[],
		message: '',
	});

	const serviceOptions = [
		{ id: 'regular', label: t.services.regular.title },
		{ id: 'floor', label: t.services.floor.title },
		{ id: 'windows', label: t.services.windows.title },
		{ id: 'carpets', label: t.services.carpets.title },
		{ id: 'pressure', label: t.services.pressure.title },
	];

	const handleServiceToggle = (serviceId: string) => {
		setFormData(prev => ({
			...prev,
			services: prev.services.includes(serviceId)
				? prev.services.filter(s => s !== serviceId)
				: [...prev.services, serviceId],
		}));
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsSubmitting(true);
		setSubmitStatus('idle');

		try {
			// Get service labels for the selected services
			const selectedServices = formData.services
				.map(serviceId => {
					const service = serviceOptions.find(s => s.id === serviceId);
					return service ? service.label : '';
				})
				.filter(Boolean)
				.join(', ');

			// Prepare template parameters
			const templateParams = {
				from_name: `${formData.firstName} ${formData.lastName}`,
				firstName: formData.firstName,
				lastName: formData.lastName,
				company: formData.company || 'N/A',
				reply_to: formData.email,
				from_email: formData.email,
				email: formData.email,
				phone: formData.phone,
				services: selectedServices || 'None selected',
				message: formData.message,
				to_name: 'Procire Team',
			};

			// Initialize EmailJS with your Public Key
			if (process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY) {
				emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY);
			} // Replace with your EmailJS Public Key

			// Send email using EmailJS
			const response = await emailjs.send(
				process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!, // Replace with your EmailJS Service ID
				process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!, // Replace with your EmailJS Template ID
				templateParams
			);

			console.log('Email sent successfully:', response);
			setSubmitStatus('success');

			// Reset form after success
			setTimeout(() => {
				setFormData({
					firstName: '',
					lastName: '',
					company: '',
					email: '',
					phone: '',
					services: [],
					message: '',
				});
				setSubmitStatus('idle');
			}, 3000);
		} catch (error: any) {
			console.error('Email send failed:', error);
			console.error('Error details:', error.text || error.message);
			setSubmitStatus('error');
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<section id='quote' className='py-24 bg-background'>
			<div className='container mx-auto px-4'>
				<div className='max-w-3xl mx-auto'>
					<div className='text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700'>
						<h2 className='text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance'>
							{t.quote.title}
						</h2>
						<p className='text-xl text-muted-foreground text-pretty'>
							{t.quote.subtitle}
						</p>
					</div>

					<Card className='animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200'>
						<CardHeader>
							<CardTitle className='text-2xl'>{t.nav.contact}</CardTitle>
							<CardDescription>
								{locale === 'fr'
									? 'Tous les champs sont requis pour traiter votre demande'
									: 'All fields are required to process your request'}
							</CardDescription>
						</CardHeader>
						<CardContent>
							<form onSubmit={handleSubmit} className='space-y-6'>
								<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
									<div className='space-y-2'>
										<Label htmlFor='firstName'>{t.quote.firstName}</Label>
										<Input
											id='firstName'
											required
											value={formData.firstName}
											onChange={e =>
												setFormData({ ...formData, firstName: e.target.value })
											}
										/>
									</div>
									<div className='space-y-2'>
										<Label htmlFor='lastName'>{t.quote.lastName}</Label>
										<Input
											id='lastName'
											required
											value={formData.lastName}
											onChange={e =>
												setFormData({ ...formData, lastName: e.target.value })
											}
										/>
									</div>
								</div>

								<div className='space-y-2'>
									<Label htmlFor='company'>{t.quote.company}</Label>
									<Input
										id='company'
										value={formData.company}
										onChange={e =>
											setFormData({ ...formData, company: e.target.value })
										}
									/>
								</div>

								<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
									<div className='space-y-2'>
										<Label htmlFor='email'>{t.quote.email}</Label>
										<Input
											id='email'
											type='email'
											required
											value={formData.email}
											onChange={e =>
												setFormData({ ...formData, email: e.target.value })
											}
										/>
									</div>
									<div className='space-y-2'>
										<Label htmlFor='phone'>{t.quote.phone}</Label>
										<Input
											id='phone'
											type='tel'
											required
											value={formData.phone}
											onChange={e =>
												setFormData({ ...formData, phone: e.target.value })
											}
										/>
									</div>
								</div>

								<div className='space-y-3'>
									<Label>{t.quote.service}</Label>
									<div className='space-y-3 border border-border rounded-lg p-4 bg-muted/30'>
										{serviceOptions.map(service => (
											<div
												key={service.id}
												className='flex items-center space-x-2'
											>
												<Checkbox
													id={service.id}
													checked={formData.services.includes(service.id)}
													onCheckedChange={() =>
														handleServiceToggle(service.id)
													}
												/>
												<label
													htmlFor={service.id}
													className='text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer'
												>
													{service.label}
												</label>
											</div>
										))}
									</div>
								</div>

								<div className='space-y-2'>
									<Label htmlFor='message'>{t.quote.message}</Label>
									<Textarea
										id='message'
										required
										rows={5}
										placeholder={t.quote.messagePlaceholder}
										value={formData.message}
										onChange={e =>
											setFormData({ ...formData, message: e.target.value })
										}
									/>
								</div>

								{submitStatus === 'success' && (
									<div className='bg-accent/10 border border-accent text-accent-foreground px-4 py-3 rounded-lg animate-in fade-in slide-in-from-top-2'>
										{t.quote.success}
									</div>
								)}

								{submitStatus === 'error' && (
									<div className='bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded-lg animate-in fade-in slide-in-from-top-2'>
										{t.quote.error}
									</div>
								)}

								<Button
									type='submit'
									size='lg'
									disabled={isSubmitting}
									className='w-full  hover:bg-accent/90 gap-2'
								>
									{isSubmitting ? (
										<span>
											{locale === 'fr' ? 'Envoi en cours...' : 'Sending...'}
										</span>
									) : (
										<>
											{t.quote.submit}
											<Send className='h-4 w-4' />
										</>
									)}
								</Button>
							</form>
						</CardContent>
					</Card>
				</div>
			</div>
		</section>
	);
}
