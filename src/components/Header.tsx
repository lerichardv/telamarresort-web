"use client";

import React, { useState, useEffect, useRef } from "react";
import { Calendar, Menu, X, MapPin, Phone } from "lucide-react";
import { gsap } from "gsap";

export default function Header() {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const [isScrolled, setIsScrolled] = useState(false);
	const navRef = useRef<HTMLElement>(null);
	const mobileMenuRef = useRef<HTMLDivElement>(null);

	// Scroll detection
	useEffect(() => {
		const onScroll = () => setIsScrolled(window.scrollY > 40);
		window.addEventListener("scroll", onScroll);
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	// Entrance animation on load
	useEffect(() => {
		if (!navRef.current) return;
		gsap.to(navRef.current, {
			y: 0,
			opacity: 1,
			duration: 1.2,
			delay: 0.15,
			ease: "power4.out",
		});
	}, []);

	// GSAP navbar height and background styling transition
	useEffect(() => {
		if (!navRef.current) return;
		gsap.to(navRef.current, {
			backgroundColor: isScrolled ? "rgba(0,8,29,0.97)" : "rgba(0,0,0,0)",
			borderColor: isScrolled ? "rgba(200,159,45,0.25)" : "rgba(255,255,255,0.08)",
			boxShadow: isScrolled ? "0 8px 40px rgba(0,0,0,0.5)" : "none",
			duration: 0.4,
			ease: "power2.out",
		});

		// Animate the collapsing topbar height
		gsap.to(".gsap-topbar", {
			height: isScrolled ? 0 : "auto",
			opacity: isScrolled ? 0 : 1,
			paddingTop: isScrolled ? 0 : "0.5rem",
			paddingBottom: isScrolled ? 0 : "0.5rem",
			borderBottomWidth: isScrolled ? 0 : "1px",
			duration: 0.4,
			ease: "power2.out",
		});

		// Animate the main navbar container padding
		gsap.to(".gsap-navbar-main", {
			paddingTop: isScrolled ? "0.6rem" : "1.25rem",
			paddingBottom: isScrolled ? "0.6rem" : "1.25rem",
			duration: 0.4,
			ease: "power2.out",
		});
	}, [isScrolled]);

	// Clean overflow lock on unmount
	useEffect(() => {
		return () => {
			document.body.style.overflow = "";
		};
	}, []);

	// GSAP Mobile Menu Overlay Animation
	useEffect(() => {
		if (!mobileMenuRef.current) return;

		const items = mobileMenuRef.current.querySelectorAll(".gsap-mobile-item");

		if (mobileMenuOpen) {
			// Lock screen scrolling while mobile menu is open
			document.body.style.overflow = "hidden";

			// Slide/Reveal Menu
			gsap.to(mobileMenuRef.current, {
				clipPath: "circle(150% at 92% 6%)",
				WebkitClipPath: "circle(150% at 92% 6%)",
				opacity: 1,
				duration: 0.8,
				ease: "power3.inOut",
				pointerEvents: "auto",
				overwrite: "auto",
			});

			// Stagger items entrance
			gsap.fromTo(items,
				{ y: 25, opacity: 0 },
				{
					y: 0,
					opacity: 1,
					duration: 0.6,
					stagger: 0.08,
					ease: "power2.out",
					delay: 0.25,
					overwrite: "auto"
				}
			);
		} else {
			// Restore screen scrolling
			document.body.style.overflow = "";

			// Shrink Menu back to button
			gsap.to(mobileMenuRef.current, {
				clipPath: "circle(0% at 92% 6%)",
				WebkitClipPath: "circle(0% at 92% 6%)",
				opacity: 0,
				duration: 0.6,
				ease: "power3.inOut",
				pointerEvents: "none",
				overwrite: "auto",
			});

			// Fade out items
			gsap.to(items, {
				opacity: 0,
				y: -15,
				duration: 0.4,
				ease: "power2.in",
				overwrite: "auto"
			});
		}
	}, [mobileMenuOpen]);

	return (
		<header ref={navRef} style={{ transform: "translateY(-100px)", opacity: 0 }} className="fixed top-0 z-50 w-full border-b border-white/8 backdrop-blur-md">
			{/* Topbar */}
			<div className="gsap-topbar w-full border-b border-white/5 py-2 text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-300 overflow-hidden flex items-center justify-between px-6 md:px-12 lg:px-16">
				<div className="flex items-center gap-2">
					<MapPin className="w-3.5 h-3.5 text-[#e5be53] shrink-0" />
					<span className="hidden md:inline">Barrio Independencia, Tela, Atlántida, Honduras</span>
					<a href="https://maps.google.com/?q=Telamar+Resort+Tela" target="_blank" rel="noopener noreferrer" className="md:ml-2 ml-0 text-[#e5be53] hover:underline normal-case tracking-normal shrink-0">
						Ver en Google Maps
					</a>
				</div>
				<div className="flex items-center gap-2">
					<Phone className="w-3.5 h-3.5 text-[#e5be53] shrink-0" />
					<a href="tel:+50433304579" className="hover:text-[#e5be53] transition-colors">
						(+504) 3330-4579
					</a>
				</div>
			</div>

			{/* Main Navbar */}
			<div className="gsap-navbar-main w-full px-6 md:px-12 lg:px-16 flex items-center justify-between py-5">
				<a href="#" className="group">
					<img src="/images/telamar-logo.png" alt="Telamar Resort" className={`w-auto object-contain transition-all duration-300 group-hover:scale-105 ${isScrolled ? "h-8 md:h-9" : "h-10 md:h-11"}`} />
				</a>

				<nav className="hidden lg:flex items-center gap-9">
					{["#inicio", "#nosotros", "#habitaciones", "#actividades", "#paquetes", "#contacto"].map((href, i) => (
						<a key={href} href={href} className="text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-200 hover:text-[#e5be53] transition-colors">
							{["Inicio", "Conócenos", "Habitaciones", "Actividades", "Paquetes", "Contacto"][i]}
						</a>
					))}
				</nav>

				<a href="#booking" className="hidden lg:flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#d1a738] via-[#e5be53] to-[#b89028] hover:brightness-110 text-white font-bold text-[11px] uppercase tracking-[0.18em] border border-[#e5be53]/30 transition-all shadow-xl">
					<Calendar className="w-3.5 h-3.5" />
					RESERVAR
				</a>

				<button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 border border-[#c89f2d]/30 text-zinc-200 hover:text-[#e5be53]">
					{mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
				</button>
			</div>

			{/* Full-width and full-height artistic mobile menu */}
			<div
				ref={mobileMenuRef}
				className="lg:hidden fixed inset-0 w-screen h-screen bg-[#040f2d] z-[99] flex flex-col items-center justify-center p-8 select-none pointer-events-none opacity-0"
				style={{
					clipPath: "circle(0% at 92% 6%)",
					WebkitClipPath: "circle(0% at 92% 6%)"
				}}
			>
				{/* Top-right Close Button inside overlay */}
				<button
					onClick={() => setMobileMenuOpen(false)}
					className="absolute top-6 right-6 p-3 border border-[#c89f2d]/30 text-[#e5be53] hover:text-white cursor-pointer z-50 rounded-none bg-[#00081d]/50 backdrop-blur-sm"
				>
					<X className="w-5 h-5" />
				</button>

				{/* Brand elements overlaying background */}
				<div className="absolute top-6 left-6 select-none opacity-20 gsap-mobile-item">
					<span className="text-[8px] font-black uppercase tracking-[0.3em] text-[#e5be53]">TELAMAR RESORT</span>
				</div>

				<div className="flex flex-col items-center gap-12 w-full max-w-sm text-center">
					{/* Logo at the center */}
					<div className="gsap-mobile-item select-none pointer-events-none transform-gpu">
						<img
							src="/images/telamar-logo.png"
							alt="Telamar Resort"
							className="h-16 w-auto object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
						/>
					</div>

					{/* Navigation Links list */}
					<nav className="flex flex-col gap-4 w-full">
						{["#inicio", "#nosotros", "#habitaciones", "#actividades", "#paquetes", "#contacto"].map((href, i) => (
							<div key={href} className="gsap-mobile-item overflow-hidden">
								<a
									href={href}
									onClick={() => setMobileMenuOpen(false)}
									className="text-lg md:text-xl font-bold uppercase tracking-[0.22em] text-zinc-100 hover:text-[#e5be53] transition-colors py-2.5 block border-b border-white/5 hover:border-[#e5be53]/25"
								>
									{["Inicio", "Conócenos", "Habitaciones", "Actividades", "Paquetes", "Contacto"][i]}
								</a>
							</div>
						))}
					</nav>

					{/* Booking CTA Button */}
					<div className="gsap-mobile-item w-full mt-2">
						<a
							href="#booking"
							onClick={() => setMobileMenuOpen(false)}
							className="flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-[#d1a738] via-[#e5be53] to-[#b89028] hover:brightness-110 text-white font-bold text-xs uppercase tracking-[0.2em] border border-[#e5be53]/30 shadow-2xl transition-all"
						>
							<Calendar className="w-4 h-4" /> RESERVAR
						</a>
					</div>
				</div>
			</div>
		</header>
	);
}
