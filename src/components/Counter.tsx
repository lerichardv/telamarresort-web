"use client";

import React, { useState, useEffect, useRef } from "react";

interface CounterProps {
	value: string;
	label: string;
	delay?: number;
	startTrigger?: boolean;
}

export default function Counter({ value, label, delay = 0, startTrigger }: CounterProps) {
	const [count, setCount] = useState(0);
	const elementRef = useRef<HTMLDivElement>(null);
	const [hasAnimated, setHasAnimated] = useState(false);

	const match = value.match(/^([^0-9]*)([0-9]+)(.*)$/);
	const prefix = match ? match[1].trim() : "";
	const targetNumber = match ? parseInt(match[2], 10) : 0;
	const suffix = match ? match[3] : "";

	useEffect(() => {
		// If startTrigger is explicitly provided, trigger calculation based on it
		if (startTrigger !== undefined) {
			if (startTrigger && !hasAnimated) {
				setHasAnimated(true);
				setTimeout(() => {
					const duration = 1500;
					const startTime = performance.now();

					const animate = (currentTime: number) => {
						const elapsedTime = currentTime - startTime;
						const progress = Math.min(elapsedTime / duration, 1);
						const easeProgress = progress * (2 - progress);
						const currentVal = Math.round(easeProgress * targetNumber);
						setCount(currentVal);

						if (progress < 1) {
							requestAnimationFrame(animate);
						}
					};
					requestAnimationFrame(animate);
				}, delay);
			}
			return;
		}

		// Fallback to IntersectionObserver
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting && !hasAnimated) {
					setHasAnimated(true);
					setTimeout(() => {
						const duration = 1500;
						const startTime = performance.now();

						const animate = (currentTime: number) => {
							const elapsedTime = currentTime - startTime;
							const progress = Math.min(elapsedTime / duration, 1);
							const easeProgress = progress * (2 - progress);
							const currentVal = Math.round(easeProgress * targetNumber);
							setCount(currentVal);

							if (progress < 1) {
								requestAnimationFrame(animate);
							}
						};
						requestAnimationFrame(animate);
					}, delay);
				}
			},
			{ threshold: 0.1 }
		);

		const currentRef = elementRef.current;
		if (currentRef) {
			observer.observe(currentRef);
		}

		return () => {
			if (currentRef) {
				observer.unobserve(currentRef);
			}
		};
	}, [targetNumber, hasAnimated, delay, startTrigger]);

	return (
		<div ref={elementRef}>
			<span className="text-3xl font-black text-[#e5be53] block">
				{prefix}
				{count}
				{suffix}
			</span>
			<span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mt-1 block">
				{label}
			</span>
		</div>
	);
}
