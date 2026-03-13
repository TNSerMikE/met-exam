// src/lib/index.ts

// A type for Met search results
export type ObjectResults = {
	total: number;
	objectIDs: number[];
};

// A type for Met object detail
export type MetMuseumHolding = {
	objectID: number;
	title: string;
	primaryImage: string;
	primaryImageSmall: string;
	artistDisplayName: string;
	artistDisplayBio: string;
	department: string;
	objectName: string;
	dimensions: string;
	creditLine: string;
	isPublicDomain: boolean;
	medium?: string;
	repository?: string;
};

// A tiny helper type for a "card-style" home page
export type BasicCardItem = {
	id: string | number;
	title: string;
	description?: string;
	image?: string;
};