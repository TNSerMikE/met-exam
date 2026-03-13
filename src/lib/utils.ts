import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChild<T> = T extends { child?: any } ? Omit<T, "child"> : T;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChildren<T> = T extends { children?: any } ? Omit<T, "children"> : T;
export type WithoutChildrenOrChild<T> = WithoutChildren<WithoutChild<T>>;
export type WithElementRef<T, U extends HTMLElement = HTMLElement> = T & { ref?: U | null };

// A function to implement the Fisher-Yates alogrithm. 
export function shuffle(originalArray: Array<number>): Array<number> { 
// Create a copy of the original array to avoid mutating it 
const shuffled: Array<number> = [...originalArray]; 
// Start from the end of the array and swap each element with a random one before it 
for (let i = shuffled.length - 1; i > 0; i--) { 
const j = Math.floor(Math.random() * (i + 1)); 
// Swap elements at indices i and j 
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; 
  } 
return shuffled; 
}
