"use client";

import React, { useState, useEffect, useRef } from "react";
import Counter from "@/components/Counter";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
	Calendar,
	Users,
	Search,
	ChevronLeft,
	ChevronRight,
	MapPin,
	Phone,
	Mail,
	Compass,
	ArrowRight,
	Award,
} from "lucide-react";
import Footer, { FacebookIcon, InstagramIcon } from "@/components/Footer";

export default function Home() {
	const [currentSlide, setCurrentSlide] = useState(0);
	const [activeRoom, setActiveRoom] = useState(0);
	const [submitted, setSubmitted] = useState(false);
	const [checkIn, setCheckIn] = useState("");
	const [checkOut, setCheckOut] = useState("");
	const [guests, setGuests] = useState("2");
	const [roomType, setRoomType] = useState("all-inclusive");
	const [contactName, setContactName] = useState("");
	const [contactEmail, setContactEmail] = useState("");
	const [contactMessage, setContactMessage] = useState("");
	const [countersActive, setCountersActive] = useState(false);
	const heroTextRef = useRef<HTMLDivElement>(null);
	const heroBgRef = useRef<HTMLDivElement>(null);
	const nosotrosContainerRef = useRef<HTMLElement>(null);
	const nosotrosMaskRef = useRef<HTMLDivElement>(null);
	const curtainRef = useRef<HTMLDivElement>(null);
	const isFirstRender = useRef(true);

	const heroSlides = [
		{
			id: 1,
			label: "PLAYA DE TELAMAR",
			title: "El Encanto Único del Caribe",
			image: "/images/telamar-hero-1.webp",
		},
		{
			id: 2,
			label: "PISCINAS & VILLAS",
			title: "Oasis de Confort y Diversión",
			image: "/images/telamar-hero-2.webp",
		},
		{
			id: 3,
			label: "PLAYA PRIVADA",
			title: "Aguas Cristalinas y Arena Dorada",
			image: "/images/telamar-hero-3.webp",
		},
		{
			id: 4,
			label: "EXPERIENCIA TELAMAR",
			title: "El Destino Insignia de Honduras",
			image: "/images/telamar-hero-4.webp",
		},
	];

	const rooms = [
		{
			label: "Habitación Standard",
			desc: "Cómoda y funcional, equipada con dos camas matrimoniales o una King, aire acondicionado, TV por cable y Wi-Fi. Ideal para familias que buscan conveniencia y relax.",
			image: "/images/habitaciones/standard.webp",
			price: "$115",
			link: "https://www.telamarresort.com/habitacion-standard/",
		},
		{
			label: "Habitación Jardín",
			desc: "Disfruta de vistas relajantes a nuestros senderos y jardines tropicales. Cuenta con terraza o balcón, aire acondicionado, TV y todas las comodidades del Caribe.",
			image: "/images/habitaciones/jardin.webp",
			price: "$135",
			link: "https://www.telamarresort.com/habitacion-jardin/",
		},
		{
			label: "Villas",
			desc: "La opción definitiva para grupos o familias numerosas. Cuentan con sala, comedor, cocina completamente equipada, de 2 a 4 dormitorios y balcón privado.",
			image: "/images/habitaciones/villas.webp",
			price: "$185",
			link: "https://www.telamarresort.com/villas/",
		},
	];

	const activities = [
		{
			label: "Fiestas de Fin de Año",
			sub: "Eventos Especiales",
			image: "/images/actividades/actividad1.webp",
		},
		{
			label: "Aqua Aeróbicos",
			sub: "Todos los días",
			image: "/images/actividades/actividad2.webp",
		},
		{
			label: "Fiestas en el Delfín",
			sub: "Fines de Semana",
			image: "/images/actividades/actividad3.jpg",
		},
		{
			label: "Gastronomía Marina",
			sub: "Desayuno, almuerzo & cena",
			image: "/images/actividades/actividad4.webp",
		},
	];



	// Slide timer (resets when currentSlide changes)
	useEffect(() => {
		const t = setTimeout(() => {
			setCurrentSlide((p) => (p + 1) % heroSlides.length);
		}, 6000);
		return () => clearTimeout(t);
	}, [currentSlide, heroSlides.length]);

	// Active room timer (resets when activeRoom changes)
	useEffect(() => {
		const t = setTimeout(() => {
			setActiveRoom((p) => (p + 1) % rooms.length);
		}, 5000);
		return () => clearTimeout(t);
	}, [activeRoom, rooms.length]);

	// GSAP hero text & smooth image zoom-in on slide change
	useEffect(() => {
		if (isFirstRender.current) {
			isFirstRender.current = false;
			return;
		}

		if (heroTextRef.current) {
			gsap.fromTo(heroTextRef.current.children,
				{ y: 30, opacity: 0 },
				{ y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" }
			);
		}

		const slideImgs = document.querySelectorAll<HTMLImageElement>(".hero-slide-img");
		slideImgs.forEach((img, idx) => {
			if (idx === currentSlide) {
				gsap.fromTo(
					img,
					{ scale: 1.15 },
					{ scale: 1, duration: 6.5, ease: "power1.out", overwrite: "auto" }
				);
			} else {
				gsap.set(img, { scale: 1 });
			}
		});
	}, [currentSlide]);

	// GSAP ScrollTrigger animations on scroll
	useEffect(() => {
		gsap.registerPlugin(ScrollTrigger);

		let smoother: any = null;
		let ctx: any = null;

		// Dynamically import ScrollSmoother only in the browser (client-side) to prevent SSR compilation errors
		import("@/lib/ScrollSmoother").then((module) => {
			const ScrollSmoother = module.ScrollSmoother;
			gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

			ctx = gsap.context(() => {
				// Initialize ScrollSmoother
				smoother = ScrollSmoother.create({
					wrapper: "#smooth-wrapper",
					content: "#smooth-content",
					smooth: 1.5, // 1.5s delay smoothing for luxury feel
					effects: true, // Enables data-speed / data-lag features
				});

				// Page Load Intro Timeline (Curtain Reveal + Hero Text Entrance + Initial Zoom)
				if (curtainRef.current) {
					const introTl = gsap.timeline();
					
					// Curtain slides up from bottom to top, revealing background
					introTl.to(curtainRef.current, {
						yPercent: -100,
						duration: 1.4,
						ease: "power4.inOut",
						onComplete: () => {
							if (curtainRef.current) {
								curtainRef.current.style.display = "none";
							}
						}
					});

					// Hero text stagger entrance
					if (heroTextRef.current) {
						introTl.fromTo(
							heroTextRef.current.children,
							{ y: 30, opacity: 0 },
							{ y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" },
							"-=0.5" // Starts slightly before curtain finishes sliding up
						);
					}

					// Hero initial image zoom-out
					const activeSlideImg = document.querySelector<HTMLImageElement>(".hero-slide-img");
					if (activeSlideImg) {
						introTl.fromTo(
							activeSlideImg,
							{ scale: 1.15 },
							{ scale: 1, duration: 6.5, ease: "power1.out" },
							"-=0.9" // Starts as curtain moves up
						);
					}
				}

				// 1. Nosotros Section - Mask Reveal & Pinning
				if (nosotrosContainerRef.current && nosotrosMaskRef.current) {
					const tl = gsap.timeline({
						scrollTrigger: {
							trigger: nosotrosContainerRef.current,
							start: "top top",
							end: "+=150%",
							scrub: 1,
							pin: true,
							anticipatePin: 1,
							invalidateOnRefresh: true,
						}
					});

					tl.fromTo(
						nosotrosMaskRef.current,
						{
							clipPath: "inset(40% 40% 40% 40%)",
							WebkitClipPath: "inset(40% 40% 40% 40%)",
						},
						{
							clipPath: "inset(0% 0% 0% 0%)",
							WebkitClipPath: "inset(0% 0% 0% 0%)",
							ease: "none",
						}
					);

					tl.fromTo(
						".gsap-nosotros-left",
						{ y: 50, opacity: 0 },
						{ y: 0, opacity: 1, ease: "power2.out" },
						"-=0.4"
					);

					tl.fromTo(
						".gsap-nosotros-right",
						{ y: 50, opacity: 0 },
						{ y: 0, opacity: 1, ease: "power2.out" },
						"-=0.3"
					);

					// Trigger counters exactly as the right content starts appearing (aligned with the right column fade-in start)
					tl.call(() => {
						setCountersActive(true);
					}, undefined, "-=0.3");
				}

				// 2. Habitaciones Section
				gsap.fromTo(".gsap-rooms-header",
					{ y: 30, opacity: 0 },
					{
						y: 0, opacity: 1, duration: 0.8, ease: "power2.out", scrollTrigger: {
							trigger: "#habitaciones",
							start: "top 65%",
							toggleActions: "play none none none"
						}
					}
				);
				gsap.fromTo(".gsap-rooms-grid > div",
					{ y: 40, opacity: 0 },
					{
						y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: "power2.out", scrollTrigger: {
							trigger: ".gsap-rooms-grid",
							start: "top 70%",
							toggleActions: "play none none none"
						}
					}
				);

				// 3. Actividades Section
				gsap.fromTo(".gsap-act-header",
					{ y: 30, opacity: 0 },
					{
						y: 0, opacity: 1, duration: 0.8, ease: "power2.out", scrollTrigger: {
							trigger: "#actividades",
							start: "top 65%",
							toggleActions: "play none none none"
						}
					}
				);
				gsap.fromTo(".gsap-act-grid > div",
					{ y: 40, opacity: 0 },
					{
						y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: "power2.out", scrollTrigger: {
							trigger: ".gsap-act-grid",
							start: "top 70%",
							toggleActions: "play none none none"
						}
					}
				);

				// 4. Paquetes Section
				gsap.fromTo(".gsap-pkg-card",
					{ y: 40, opacity: 0 },
					{
						y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power2.out", scrollTrigger: {
							trigger: "#paquetes",
							start: "top 65%",
							toggleActions: "play none none none"
						}
					}
				);

				// 5. Nuestro Personal Section
				gsap.fromTo(".gsap-pers-left",
					{ x: -50, opacity: 0 },
					{
						x: 0, opacity: 1, duration: 0.8, ease: "power2.out", scrollTrigger: {
							trigger: "#personal",
							start: "top 65%",
							toggleActions: "play none none none"
						}
					}
				);
				gsap.fromTo(".gsap-pers-grid > div",
					{ y: 40, opacity: 0 },
					{
						y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: "power2.out", scrollTrigger: {
							trigger: ".gsap-pers-grid",
							start: "top 70%",
							toggleActions: "play none none none"
						}
					}
				);

				// 6. Contacto Section
				gsap.fromTo(".gsap-contact-left",
					{ x: -50, opacity: 0 },
					{
						x: 0, opacity: 1, duration: 0.8, ease: "power2.out", scrollTrigger: {
							trigger: "#contacto",
							start: "top 65%",
							toggleActions: "play none none none"
						}
					}
				);
				gsap.fromTo(".gsap-contact-right",
					{ x: 50, opacity: 0 },
					{
						x: 0, opacity: 1, duration: 0.8, ease: "power2.out", scrollTrigger: {
							trigger: "#contacto",
							start: "top 65%",
							toggleActions: "play none none none"
						}
					}
				);
			});
		});

		return () => {
			if (ctx) ctx.revert();
			if (smoother) smoother.kill();
		};
	}, []);

	const handleBooking = (e: React.FormEvent) => {
		e.preventDefault();
		alert(`Buscando disponibilidad — Llegada: ${checkIn || "hoy"} | Salida: ${checkOut || "mañana"} | Huéspedes: ${guests}`);
	};

	const handleContact = (e: React.FormEvent) => {
		e.preventDefault();
		setSubmitted(true);
		setTimeout(() => { setSubmitted(false); setContactName(""); setContactEmail(""); setContactMessage(""); }, 5000);
	};

	return (
		<div id="smooth-wrapper" className="min-h-screen bg-[#00081d] text-zinc-100 font-sans overflow-x-hidden">
			<div id="smooth-content">



			{/* ── HERO — Full-screen Image Slider ── */}
			<section id="inicio" className="relative h-screen w-full overflow-hidden">
				{/* Loading Curtain overlay */}
				<div
					ref={curtainRef}
					className="absolute inset-0 z-30 bg-[#040f2d] origin-top"
				/>
				{/* Image backgrounds */}
				<div ref={heroBgRef} className="absolute inset-0 w-full h-full">
					{heroSlides.map((slide, i) => (
						<div key={slide.id} className={`absolute inset-0 transition-opacity duration-1200 ease-in-out ${i === currentSlide ? "opacity-100" : "opacity-0"}`}>
							<img src={slide.image} alt={slide.title} className="w-full h-full object-cover hero-slide-img transform-gpu" />
						</div>
					))}
					{/* Cinematic gradient */}
					{/* <div className="absolute inset-0 bg-gradient-to-t from-black via-[#00081d]/10 to-[#00081d]/0" /> */}
					<div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent" />
					<div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
				</div>

				{/* Slide content — bottom-left minimal */}
				<div ref={heroTextRef} className="absolute bottom-24 left-0 px-6 md:px-12 lg:px-16 z-10 flex flex-col gap-4">
					<span className="text-[10px] font-black uppercase tracking-[0.35em] text-[#e5be53] bg-[#00081d]/70 border border-[#c89f2d]/30 px-3 py-1.5 backdrop-blur-md self-start">
						{heroSlides[currentSlide].label}
					</span>
					<h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black uppercase leading-tight text-white drop-shadow-2xl tracking-tight">
						{heroSlides[currentSlide].title}
					</h1>
					<a href="#booking" className="self-start flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#d1a738] via-[#e5be53] to-[#b89028] hover:brightness-110 text-white font-bold text-xs uppercase tracking-[0.2em] border border-[#e5be53]/30 shadow-2xl group mt-2">
						<Calendar className="w-4 h-4" />
						Reservar Estadía
						<ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
					</a>
				</div>

				{/* Slide counter + nav — bottom-right */}
				<div className="absolute bottom-24 right-6 md:right-12 lg:right-16 xl:right-24 z-10 flex items-center gap-4">
					<button onClick={() => setCurrentSlide((p) => (p - 1 + heroSlides.length) % heroSlides.length)} className="p-2.5 border border-white/25 hover:border-[#e5be53] hover:bg-[#e5be53] hover:text-black text-white transition-all">
						<ChevronLeft className="w-4 h-4" />
					</button>
					<span className="text-xs font-black tracking-widest text-white">
						<span className="text-[#e5be53]">0{currentSlide + 1}</span>
						<span className="text-zinc-500"> / 0{heroSlides.length}</span>
					</span>
					<button onClick={() => setCurrentSlide((p) => (p + 1) % heroSlides.length)} className="p-2.5 border border-white/25 hover:border-[#e5be53] hover:bg-[#e5be53] hover:text-black text-white transition-all">
						<ChevronRight className="w-4 h-4" />
					</button>
				</div>

				{/* Vertical slide dots — right edge */}
				<div className="absolute right-5 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-2">
					{heroSlides.map((_, i) => (
						<button key={i} onClick={() => setCurrentSlide(i)} className={`w-1 transition-all duration-300 ${i === currentSlide ? "h-8 bg-[#e5be53]" : "h-3 bg-white/30 hover:bg-white/60"}`} />
					))}
				</div>
			</section>

			{/* ── BOOKING BAR ── */}
			{/* <section id="booking" className="relative z-20 w-full px-0">
				<form onSubmit={handleBooking} className="w-full bg-[#040f2d]/95 border-y border-[#c89f2d]/30 backdrop-blur-md">
					<div className="w-full px-6 md:px-12 lg:px-16 xl:px-24 py-6">
						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 items-end">
							<div>
								<label className="block text-[9px] font-black uppercase tracking-[0.25em] text-[#c89f2d] mb-2">Llegada</label>
								<input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} required className="w-full bg-[#00081d] border border-zinc-700 focus:border-[#e5be53] px-4 py-3.5 text-sm text-zinc-100 font-medium focus:outline-none" />
							</div>
							<div>
								<label className="block text-[9px] font-black uppercase tracking-[0.25em] text-[#c89f2d] mb-2">Salida</label>
								<input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)} required className="w-full bg-[#00081d] border border-zinc-700 focus:border-[#e5be53] px-4 py-3.5 text-sm text-zinc-100 font-medium focus:outline-none" />
							</div>
							<div>
								<label className="block text-[9px] font-black uppercase tracking-[0.25em] text-[#c89f2d] mb-2">Huéspedes</label>
								<select value={guests} onChange={e => setGuests(e.target.value)} className="w-full bg-[#00081d] border border-zinc-700 focus:border-[#e5be53] px-4 py-3.5 text-sm text-zinc-100 font-medium focus:outline-none appearance-none">
									{["1", "2", "3", "4", "5-8"].map(n => <option key={n} value={n}>{n === "5-8" ? "5-8 (Villa)" : `${n} huésped${+n > 1 ? "es" : ""}`}</option>)}
								</select>
							</div>
							<div>
								<label className="block text-[9px] font-black uppercase tracking-[0.25em] text-[#c89f2d] mb-2">Plan</label>
								<select value={roomType} onChange={e => setRoomType(e.target.value)} className="w-full bg-[#00081d] border border-zinc-700 focus:border-[#e5be53] px-4 py-3.5 text-sm text-zinc-100 font-medium focus:outline-none appearance-none">
									<option value="all-inclusive">Todo Incluido</option>
									<option value="room-only">Solo Hospedaje</option>
									<option value="executive">Executive Suite</option>
								</select>
							</div>
							<button type="submit" className="flex items-center justify-center gap-2 w-full py-4 bg-gradient-to-r from-[#d1a738] via-[#e5be53] to-[#b89028] hover:brightness-110 text-white font-bold text-xs uppercase tracking-[0.2em] border border-[#e5be53]/30 transition-all shadow-xl cursor-pointer">
								<Search className="w-4 h-4" /> Buscar Fechas
							</button>
						</div>
					</div>
				</form>
			</section> */}

			{/* ── CONOCE TELAMAR — Pinned Scroll Container with Mask Reveal ── */}
			<section
				ref={nosotrosContainerRef}
				id="nosotros"
				className="relative w-full h-screen overflow-hidden bg-[#00081d]"
			>
				{/* Soft Palms Background Pattern (Visible outside the active mask card) */}
				<div
					className="absolute inset-0 z-0 opacity-10 pointer-events-none mix-blend-overlay"
					style={{
						backgroundImage: "url('/images/palms-pattern.svg')",
						backgroundSize: "400px",
						backgroundRepeat: "repeat",
						backgroundPosition: "center",
					}}
				/>
				{/* Masked Visual Layer */}
				<div
					ref={nosotrosMaskRef}
					className="absolute inset-0 w-full h-full overflow-hidden origin-center select-none pointer-events-none"
					style={{
						clipPath: "inset(40% 40% 40% 40%)",
						WebkitClipPath: "inset(40% 40% 40% 40%)"
					}}
				>
					<img
						src="/images/telamar-resort.webp"
						alt="Vista aérea Telamar Resort"
						className="absolute inset-0 w-full h-full object-cover"
					/>
					{/* Dark gradient — strong at bottom for readability */}
					<div className="absolute inset-0 bg-gradient-to-t from-[#00081d] via-[#00081d]/30 to-transparent" />
					<div className="absolute inset-0 bg-gradient-to-r from-[#00081d]/70 via-transparent to-transparent" />
				</div>

				{/* Content Layer (Overlaid on top, not clipped, so it remains interactable and legible) */}
				<div className="absolute inset-0 flex items-end z-10 w-full">
					<div className="relative w-full px-6 md:px-12 lg:px-16 xl:px-24 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-6 items-end">
						<div className="gsap-nosotros-left opacity-0">
							<p className="text-[10px] font-black uppercase tracking-[0.35em] text-[#c89f2d] mb-4">CONÓCENOS</p>
							<h2 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase leading-none text-white tracking-tight mb-6">
								El primer <br />resort de playa<br /> en
								<span className="text-[#e5be53]">Honduras</span>
							</h2>
							<a href="#habitaciones" className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#d1a738] to-[#b89028] hover:brightness-110 text-white font-bold text-xs uppercase tracking-widest border border-[#e5be53]/30 shadow-2xl transition-all group mt-4">
								Descubrir
								<ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
							</a>
						</div>

						<div className="flex flex-col gap-8 gsap-nosotros-right opacity-0">
							<p className="text-zinc-200 text-lg leading-relaxed">
								Ubicado en la privilegiada bahía de Tela, ofrecemos más de 12,000 m² de jardines nativos, senderos de ciclismo y una franja ininterrumpida de playa caribeña privada.
							</p>
							<div className="grid grid-cols-3 gap-6 border-t border-white/15 pt-8">
								{[
									{ v: "500mts", l: "Playa Privada", delay: 100 },
									{ v: "+100", l: "Habitaciones", delay: 250 },
									{ v: "20", l: "Víllas", delay: 400 }
								].map((item) => (
									<Counter key={item.l} value={item.v} label={item.l} delay={item.delay} startTrigger={countersActive} />
								))}
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* ── HABITACIONES — Full-screen image cycling panel ── */}
			<section id="habitaciones" className="relative w-full h-screen overflow-hidden">
				{/* Room bg images */}
				{rooms.map((room, i) => (
					<div key={i} className={`absolute inset-0 transition-opacity duration-1000 ${i === activeRoom ? "opacity-100" : "opacity-0"}`}>
						<img src={room.image} alt={room.label} className="w-full h-full object-cover" />
					</div>
				))}
				<div className="absolute inset-0 bg-gradient-to-t from-[#00081d] via-[#00081d]/20 to-transparent" />
				<div className="absolute inset-0 bg-gradient-to-r from-[#00081d]/75 via-[#00081d]/20 to-transparent" />

				{/* Content */}
				<div className="absolute inset-0 flex flex-col justify-between px-6 md:px-12 lg:px-16 xl:px-24 py-24 z-10">
					{/* Top label */}
					<div className="gsap-rooms-header">
						<p className="text-[10px] font-black uppercase tracking-[0.35em] text-[#c89f2d] mb-2">HOSPEDAJE</p>
						<h2 className="text-5xl md:text-6xl font-black uppercase text-white leading-none tracking-tight">
							{rooms[activeRoom].label}
						</h2>
					</div>

					{/* Room selector cards — bottom */}
					<div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 gsap-rooms-grid">
						{rooms.map((room, i) => (
							<div key={i}>
								<button
									onClick={() => setActiveRoom(i)}
									className={`w-full text-left p-6 border transition-all duration-300 cursor-pointer backdrop-blur-md ${i === activeRoom
										? "border-[#e5be53] bg-[#00081d]/85"
										: "border-white/15 bg-[#00081d]/50 hover:border-white/30"
										}`}
								>
									<div className="flex items-center justify-between mb-3">
										<p className="text-xs font-black uppercase tracking-widest text-white">{room.label}</p>
										<span className={`text-lg font-black ${i === activeRoom ? "text-[#e5be53]" : "text-zinc-400"}`}><small className="font-regular!">desde</small> {room.price}</span>
									</div>
									<p className="text-zinc-300 text-xs leading-relaxed mb-4">{room.desc}</p>
									<a href={room.link} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest transition-colors ${i === activeRoom ? "text-[#e5be53]" : "text-zinc-400 hover:text-white"}`}>
										Ver Más <ArrowRight className="w-3 h-3" />
									</a>
								</button>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* ── ACTIVIDADES — Tall image-grid mosaic ── */}
			<section id="actividades" className="relative w-full bg-[#00081d] overflow-hidden">
				{/* Free-form Gradient Blobs */}
				<div className="absolute top-0 inset-x-0 h-96 overflow-hidden pointer-events-none z-0 opacity-40">
					<div className="absolute -top-[50%] right-[10%] w-[350px] h-[350px] rounded-full bg-gradient-to-br from-[#c89f2d]/8 via-[#c89f2d]/3 to-transparent blur-[90px] animate-blob-3" />
				</div>

				{/* Header strip */}
				<div className="relative z-10 w-full px-6 md:px-12 lg:px-16 xl:px-24 py-20 gsap-act-header">
					<p className="text-[10px] font-black uppercase tracking-[0.35em] text-[#c89f2d] mb-4">ENTRETENIMIENTO</p>
					<div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
						<h2 className="text-5xl md:text-6xl font-black uppercase text-white leading-none tracking-tight">
							Experiencias que<br /><span className="text-[#e5be53]">Hacen el Viaje</span>
						</h2>
						<p className="max-w-md text-zinc-400 text-sm leading-relaxed">
							Shows infantiles, el icónico Vaquero Fest, deportes acuáticos y gastronomía marina — nuestra agenda no para.
						</p>
					</div>
				</div>

				{/* Uniform image grid */}
				<div className="grid grid-cols-2 lg:grid-cols-4 w-full gsap-act-grid">
					{activities.map((act, i) => (
						<div key={i} className="relative overflow-hidden group cursor-pointer aspect-[4/5]">
							<img
								src={act.image}
								alt={act.label}
								className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700"
							/>
							<div className="absolute inset-0 bg-gradient-to-t from-[#00081d]/90 via-[#00081d]/20 to-transparent" />
							<div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
								<p className="text-[9px] font-black uppercase tracking-[0.25em] text-[#e5be53] mb-1">{act.sub}</p>
								<h3 className="text-base md:text-xl font-black uppercase text-white leading-tight">{act.label}</h3>
							</div>
						</div>
					))}
				</div>
			</section>

			{/* ── PAQUETES — Two full-height image panels side by side ── */}
			<section id="paquetes" className="w-full grid grid-cols-1 lg:grid-cols-2 min-h-screen">

				{/* Plan 1: Todo Incluido */}
				<div className="relative flex flex-col justify-end overflow-hidden min-h-[70vh] lg:min-h-full group gsap-pkg-card">
					<img
						src="/images/todo-incluido.webp"
						alt="Plan todo incluido"
						className="absolute inset-0 w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700"
					/>
					<div className="absolute inset-0 bg-gradient-to-t from-[#00081d] via-[#00081d]/50 to-transparent" />

					<div className="relative z-10 p-8 md:p-12 lg:p-14">
						<span className="text-[9px] font-black uppercase tracking-[0.3em] text-[#00081d] bg-[#e5be53] px-3 py-1 inline-block mb-5 shadow-lg">MÁS POPULAR</span>
						<h3 className="text-3xl md:text-4xl font-black uppercase text-white mb-2 leading-tight">Paquete con Alimentación</h3>
						<p className="text-[10px] font-black uppercase tracking-widest text-[#c89f2d] mb-6">Plan Todo Incluido</p>
						<div className="flex items-baseline gap-2 mb-7">
							<span className="text-xs font-bold text-[#e5be53] uppercase mr-1">Desde</span>
							<span className="text-5xl font-black text-[#e5be53]">$185</span>
							<span className="text-zinc-400 text-xs">/persona/noche</span>
						</div>
						<ul className="flex flex-col gap-2.5 mb-9 text-sm text-zinc-200">
							{["Buffet 3 veces al día", "Playa privada ilimitada", "Bicicletas incluidas", "Acceso a todos los shows"].map(f => (
								<li key={f} className="flex items-center gap-3">
									<span className="w-1.5 h-1.5 bg-[#e5be53] rounded-full shrink-0" />
									{f}
								</li>
							))}
						</ul>
						<a href="#booking" className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#d1a738] via-[#e5be53] to-[#b89028] hover:brightness-110 text-white font-bold text-xs uppercase tracking-widest border border-[#e5be53]/30 shadow-2xl transition-all group/btn">
							<Calendar className="w-4 h-4" />
							Reservar Plan Completo
							<ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
						</a>
					</div>
				</div>

				{/* Plan 2: Solo Hospedaje */}
				<div className="relative flex flex-col justify-end overflow-hidden min-h-[70vh] lg:min-h-full group gsap-pkg-card">
					<img
						src="/images/hospedaje.webp"
						alt="Plan solo hospedaje"
						className="absolute inset-0 w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700"
					/>
					<div className="absolute inset-0 bg-gradient-to-t from-[#040f2d] via-[#040f2d]/50 to-transparent" />

					<div className="relative z-10 p-8 md:p-12 lg:p-14">
						<span className="text-[9px] font-black uppercase tracking-[0.3em] text-[#e5be53] border border-[#e5be53]/50 px-3 py-1 inline-block mb-5 backdrop-blur-md">PLAN EUROPEO</span>
						<h3 className="text-3xl md:text-4xl font-black uppercase text-white mb-2 leading-tight">Solo Hospedaje</h3>
						<p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-6">Libertad Total</p>
						<div className="flex items-baseline gap-2 mb-7">
							<span className="text-xs font-bold text-zinc-200 uppercase mr-1">Desde</span>
							<span className="text-5xl font-black text-zinc-200">$115</span>
							<span className="text-zinc-400 text-xs">/persona/noche</span>
						</div>
						<ul className="flex flex-col gap-2.5 mb-9 text-sm text-zinc-300">
							{["Villas o habitaciones deluxe", "Playa privada ilimitada", "Bicicletas y senderos", "Alimentos por cuenta propia"].map(f => (
								<li key={f} className="flex items-center gap-3">
									<span className="w-1.5 h-1.5 bg-zinc-500 rounded-full shrink-0" />
									{f}
								</li>
							))}
						</ul>
						<a href="#booking" className="inline-flex items-center gap-3 px-8 py-4 bg-[#00081d]/80 hover:bg-[#040f2d] text-white font-bold text-xs uppercase tracking-widest border border-white/25 hover:border-[#e5be53]/50 backdrop-blur-md shadow-2xl transition-all group/btn">
							<Calendar className="w-4 h-4" />
							Reservar Hospedaje
							<ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
						</a>
					</div>
				</div>
			</section>

			{/* ── NUESTRO PERSONAL ── */}
			<section id="personal" className="relative w-full bg-[#040f2d] border-t border-zinc-900 overflow-hidden py-24 lg:py-32">
				{/* Free-form Gradient Blobs */}
				<div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-55">
					<div className="absolute -top-[10%] -left-[10%] w-[45%] h-[60%] rounded-full bg-gradient-to-br from-[#c89f2d]/8 via-[#c89f2d]/3 to-transparent blur-[120px] animate-blob-1" />
					<div className="absolute -bottom-[20%] -right-[10%] w-[45%] h-[60%] rounded-full bg-gradient-to-br from-[#0b1f45] via-[#091a48]/50 to-transparent blur-[120px] animate-blob-2" />
				</div>

				<div className="relative z-10 w-full px-6 md:px-12 lg:px-16 xl:px-24 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

					{/* Left: Text & Info */}
					<div className="lg:col-span-5 flex flex-col gap-8 gsap-pers-left">
						<div>
							<p className="text-[10px] font-black uppercase tracking-[0.35em] text-[#c89f2d] mb-4">NUESTRO PERSONAL</p>
							<h2 className="text-4xl md:text-5xl font-black uppercase leading-none text-white tracking-tight mb-6">
								Tu estadía en <br /><span className="text-[#e5be53]">buenas manos</span>
							</h2>
							<div className="w-14 h-[2px] bg-[#c89f2d]" />
						</div>

						<p className="text-zinc-300 text-base md:text-lg leading-relaxed">
							Nuestro staff ha sido capacitado para atender tus necesidades durante tu estadía. Estamos comprometidos en alcanzar la excelencia en el servicio. Contamos con certificación profesional.
						</p>

						{/* Certificación Profesional Badge */}
						<div className="flex items-start gap-4 p-5 bg-[#00081d]/60 border border-[#c89f2d]/30 backdrop-blur-md">
							<div className="w-12 h-12 bg-gradient-to-r from-[#d1a738] to-[#b89028] text-white flex items-center justify-center shadow-xl shrink-0">
								<Award className="w-6 h-6" />
							</div>
							<div>
								<h4 className="text-xs font-black uppercase tracking-wider text-white mb-1">Certificación Profesional</h4>
								<p className="text-zinc-400 text-xs leading-relaxed">
									Garantía de calidad turística, hospitalidad y excelencia operativa avalada a nivel regional.
								</p>
							</div>
						</div>
					</div>

					{/* Right: Staggered Image Grid */}
					<div className="lg:col-span-7 grid grid-cols-2 gap-6 lg:pb-12 gsap-pers-grid">
						{[
							{ role: "Recepción & Concierge", image: "/images/staff/staff1.webp" },
							{ role: "Chef Ejecutivo", image: "/images/staff/staff2.webp" },
							{ role: "Capitán de Experiencias", image: "/images/staff/staff3.webp" },
							{ role: "Supervisora de Hospitalidad", image: "/images/staff/staff4.webp" },
						].map((member, i) => (
							<div
								key={member.role}
								className={i % 2 === 1 ? "lg:translate-y-12" : ""}
							>
								<div
									className="group relative overflow-hidden aspect-[3/4] border border-white/10 hover:border-[#e5be53]/40 transition-all duration-500 shadow-xl"
								>
									{/* Image */}
									<img
										src={member.image}
										alt={member.role}
										className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700"
									/>

									{/* Gradient Overlay */}
									<div className="absolute inset-0 bg-gradient-to-t from-[#00081d]/90 via-[#00081d]/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

									{/* Info Overlay */}
									<div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
										<h3 className="text-base md:text-lg font-black uppercase text-white leading-tight">
											{member.role}
										</h3>
									</div>
								</div>
							</div>
						))}
					</div>

				</div>
			</section>

			{/* ── CONTACTO — Image BG with overlay form ── */}
			<section id="contacto" className="relative w-full min-h-screen flex items-center overflow-hidden">
				<img
					src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=85"
					alt="Contacto Telamar Resort"
					className="absolute inset-0 w-full h-full object-cover"
				/>
				<div className="absolute inset-0 bg-[#00081d]/82 backdrop-blur-sm" />

				<div className="relative z-10 w-full px-6 md:px-12 lg:px-16 xl:px-24 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

					{/* Left: Contact info */}
					<div className="flex flex-col gap-8 gsap-contact-left">
						<div>
							<p className="text-[10px] font-black uppercase tracking-[0.35em] text-[#c89f2d] mb-4">PLANIFICA TU LLEGADA</p>
							<h2 className="text-5xl md:text-6xl font-black uppercase text-white leading-none tracking-tight">
								Localización<br />&amp; <span className="text-[#e5be53]">Contacto</span>
							</h2>
							<div className="w-14 h-[2px] bg-[#c89f2d] mt-6" />
						</div>

						<div className="flex flex-col gap-6">
							{[
								{ icon: <MapPin className="w-5 h-5" />, title: "Dirección", text: "Barrio Independencia, Tela, Atlántida, Honduras." },
								{ icon: <Phone className="w-5 h-5" />, title: "Teléfono", text: "(+504) 3330-4579" },
								{ icon: <Mail className="w-5 h-5" />, title: "Correo", text: "info@telamarresort.com / servicioalcliente@telamarresort.com" },
							].map(({ icon, title, text }) => (
								<div key={title} className="flex items-start gap-4">
									<div className="w-10 h-10 bg-[#c89f2d]/15 border border-[#c89f2d]/30 flex items-center justify-center text-[#e5be53] shrink-0">
										{icon}
									</div>
									<div>
										<p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">{title}</p>
										<p className="text-zinc-200 text-sm">{text}</p>
									</div>
								</div>
							))}
						</div>

						{/* Map dot grid */}
						<div className="border border-zinc-800 bg-[#00081d]/60 p-5 backdrop-blur-md">
							<div className="h-44 w-full bg-[#00081d]/60 border border-zinc-800 flex items-center justify-center relative overflow-hidden">
								<div className="absolute inset-0 bg-[radial-gradient(#c89f2d_1px,transparent_1px)] [background-size:18px_18px] opacity-12" />
								<div className="text-center flex flex-col items-center gap-2 z-10">
									<div className="w-9 h-9 bg-gradient-to-r from-[#d1a738] to-[#b89028] text-white flex items-center justify-center shadow-xl">
										<MapPin className="w-4 h-4" />
									</div>
									<span className="text-[10px] font-black uppercase tracking-widest text-white">TELAMAR RESORT</span>
									<span className="text-[9px] font-bold uppercase tracking-wider text-[#e5be53]">BAHÍA DE TELA · HONDURAS</span>
								</div>
							</div>
						</div>
					</div>

					{/* Right: Contact form */}
					<div className="bg-[#040f2d]/80 border border-zinc-800 p-8 md:p-12 backdrop-blur-md gsap-contact-right">
						<h3 className="text-2xl font-black uppercase text-white mb-8">Envíanos un Mensaje</h3>

						{submitted ? (
							<div className="bg-[#c89f2d]/10 border border-[#c89f2d]/40 p-10 text-center">
								<Award className="w-10 h-10 text-[#e5be53] mx-auto mb-4" />
								<p className="font-black uppercase tracking-wider text-[#e5be53] mb-2">¡Mensaje Recibido!</p>
								<p className="text-zinc-400 text-xs">Nuestro equipo se pondrá en contacto contigo a la brevedad.</p>
							</div>
						) : (
							<form onSubmit={handleContact} className="flex flex-col gap-5">
								{[
									{ label: "Nombre Completo", type: "text", val: contactName, set: setContactName, ph: "Ej. Carlos Mendoza" },
									{ label: "Correo Electrónico", type: "email", val: contactEmail, set: setContactEmail, ph: "carlos@ejemplo.com" },
								].map(({ label, type, val, set, ph }) => (
									<div key={label}>
										<label className="block text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-2">{label}</label>
										<input type={type} required value={val} onChange={e => set(e.target.value)} placeholder={ph}
											className="w-full bg-[#00081d]/80 border border-zinc-800 focus:border-[#e5be53] px-4 py-3.5 text-sm text-zinc-100 focus:outline-none placeholder:text-zinc-700 transition-colors" />
									</div>
								))}
								<div>
									<label className="block text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-2">Consulta</label>
									<textarea rows={4} required value={contactMessage} onChange={e => setContactMessage(e.target.value)} placeholder="Fecha tentativa, tipo de habitación, número de huéspedes..."
										className="w-full bg-[#00081d]/80 border border-zinc-800 focus:border-[#e5be53] px-4 py-3.5 text-sm text-zinc-100 focus:outline-none placeholder:text-zinc-700 transition-colors resize-none" />
								</div>
								<button type="submit" className="w-full py-4 bg-gradient-to-r from-[#d1a738] via-[#e5be53] to-[#b89028] hover:brightness-110 text-white font-bold text-xs uppercase tracking-widest border border-[#e5be53]/30 transition-all shadow-xl cursor-pointer">
									Enviar Mensaje
								</button>
							</form>
						)}
					</div>

				</div>
			</section>

			{/* ── SOCIAL CALLOUT — Image BG ── */}
			<section className="relative w-full py-28 text-center overflow-hidden">
				<img
					src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=2000&q=80"
					alt="Telamar social"
					className="absolute inset-0 w-full h-full object-cover"
				/>
				<div className="absolute inset-0 bg-[#00081d]/80" />
				<div className="relative z-10 max-w-2xl mx-auto px-6 flex flex-col items-center gap-5">
					<a href="https://www.instagram.com/telamarresort/" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform">
						<InstagramIcon className="w-8 h-8 text-[#e5be53]" />
					</a>
					<h3 className="text-3xl font-black uppercase text-white tracking-tight">¡Síguenos en Redes!</h3>
					<p className="text-zinc-400 text-sm">Fotos en vivo de la playa, eventos de fin de semana y ofertas exclusivas para seguidores.</p>
					<div className="flex gap-4 mt-2">
						{[
							{ icon: <InstagramIcon className="w-5 h-5" />, href: "https://www.instagram.com/telamarresort/" },
							{ icon: <FacebookIcon className="w-5 h-5" />, href: "https://www.facebook.com/telamarresort/" },
						].map(({ icon, href }) => (
							<a key={href} href={href} target="_blank" rel="noopener noreferrer"
								className="p-4 border border-zinc-700 hover:border-[#e5be53] text-zinc-300 hover:text-[#e5be53] bg-[#00081d]/60 transition-all backdrop-blur-md">
								{icon}
							</a>
						))}
					</div>
				</div>
			</section>

			{/* Nested Footer to scroll smoothly with the page content */}
			<Footer />

			</div>
		</div>
	);
}
