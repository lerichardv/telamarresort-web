import React from "react";

export const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
	<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
		<rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
		<path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
		<line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
	</svg>
);

export const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
	<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
		<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
	</svg>
);

export default function Footer() {
	return (
		<footer className="relative w-full bg-[#00081d] border-t border-zinc-900 px-6 md:px-12 lg:px-16 xl:px-24 py-16 overflow-hidden">
			{/* Free-form Gradient Blobs */}
			<div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-45">
				<div className="absolute -top-[20%] -left-[10%] w-[40%] h-[80%] rounded-full bg-gradient-to-br from-[#c89f2d]/8 via-[#c89f2d]/3 to-transparent blur-[120px] animate-blob-1" />
				<div className="absolute -bottom-[20%] -right-[10%] w-[40%] h-[80%] rounded-full bg-gradient-to-br from-[#0b1f45]/80 via-[#0b1f45]/40 to-transparent blur-[120px] animate-blob-2" />
			</div>

			<div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
				<div className="flex flex-col gap-4">
					<img src="/images/telamar-logo.png" alt="Telamar Resort" className="h-10 w-auto object-contain self-start" />
					<p className="text-zinc-500 text-xs leading-relaxed mt-1">Playa privada, villas de lujo y naturaleza tropical en Tela, Honduras.</p>
				</div>
				{[
					{ title: "Dirección", items: ["Barrio Independencia,", "Tela, Atlántida,", "Honduras."], links: null },
					{ title: "Hospedajes", items: ["Habitación Standard", "Habitación Jardín", "Villas"], links: ["https://www.telamarresort.com/habitacion-standard/", "https://www.telamarresort.com/habitacion-jardin/", "https://www.telamarresort.com/villas/"] },
					{ title: "Navegación", items: ["Inicio", "Conócenos", "Actividades", "Paquetes"], links: ["#inicio", "#nosotros", "#actividades", "#paquetes"] },
				].map(({ title, items, links }) => (
					<div key={title} className="flex flex-col gap-3">
						<h4 className="text-white font-black uppercase tracking-wider text-[10px] border-l-2 border-[#c89f2d] pl-3">{title}</h4>
						{items.map((item, idx) => {
							if (links && links[idx]) {
								const isExternal = links[idx].startsWith("http");
								return (
									<a
										key={item}
										href={links[idx]}
										target={isExternal ? "_blank" : undefined}
										rel={isExternal ? "noopener noreferrer" : undefined}
										className="text-zinc-500 text-xs hover:text-[#e5be53] transition-colors"
									>
										{item}
									</a>
								);
							}
							return (
								<span key={item} className="text-zinc-500 text-xs">
									{item}
								</span>
							);
						})}
					</div>
				))}
			</div>
			<div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-wider text-zinc-700">
				<p>© {new Date().getFullYear()} Telamar Resort. Todos los derechos reservados.</p>
				<div className="flex gap-6">
					<a href="#" className="hover:text-zinc-400 transition-colors">Privacidad</a>
					<a href="#" className="hover:text-zinc-400 transition-colors">Términos</a>
				</div>
			</div>
		</footer>
	);
}
