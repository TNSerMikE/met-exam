<script lang="ts">
	import { shuffle } from '$lib/utils';
	import { Button } from '$lib/components/ui/button/index.js';
	import { Input } from '$lib/components/ui/input/index.js';
	import type { MetMuseumHolding, ObjectResults } from '$lib';

	let searchTerm: string = $state('');
	let objectIDs: Array<number> = $state([]);

	// normal search function that uses the searchTerm variable
	async function search(): Promise<void> {
		const apiURL = `https://collectionapi.metmuseum.org/public/collection/v1/search?q=${encodeURIComponent(searchTerm)}`;

		const response = await fetch(apiURL);
		if (!response.ok) throw new Error('Search failed');

		const data: ObjectResults = await response.json();

		// keep only first 10 results
		objectIDs = shuffle(data.objectIDs).slice(0, 10); 
	}

	// fish button search function that hardcodes "fish" as the search term
	async function fish(): Promise<void> {
		const apiURL = `https://collectionapi.metmuseum.org/public/collection/v1/search?q=${encodeURIComponent('fish')}`;

		const response = await fetch(apiURL);
		if (!response.ok) throw new Error('Search failed');

		const data: ObjectResults = await response.json();

		objectIDs = shuffle(data.objectIDs).slice(0, 10); 
	}

	// bird button search function that hardcodes "birds" as the search term
	async function bird(): Promise<void> {
		const apiURL = `https://collectionapi.metmuseum.org/public/collection/v1/search?q=${encodeURIComponent('bird')}`;

		const response = await fetch(apiURL);
		if (!response.ok) throw new Error('Search failed');

		const data: ObjectResults = await response.json();

		objectIDs = shuffle(data.objectIDs).slice(0, 10); 
	}

	async function getObjectData(id: number): Promise<MetMuseumHolding> {
		const response = await fetch(
			`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`
		);

		if (!response.ok) throw new Error('Object lookup failed');

		return await response.json();
	}
</script>

<h1 class="mb-2 text-3xl font-bold">Met Museum Fishes & Birds...and Other Artworks!</h1>
<p class="mb-4 text-gray-600">Use Fish or Bird buttons to search for themed Artworks.</p>

<!-- Search and buttons -->
<div class="mb-6 flex gap-2">
	<Input bind:value={searchTerm} placeholder="You can also search for other artworks..." />
	<Button onclick={search} class="hover:bg-blue-700 active:scale-95">Search</Button>
	<Button onclick={fish} class="hover:bg-blue-700 active:scale-95">Fish button</Button>
	<Button onclick={bird} class="hover:bg-green-700 active:scale-95">Bird button</Button>
</div>


<div class="grid gap-4 sm:grid-cols-2">
	{#each objectIDs as id}
		{#await getObjectData(id)}
			<div class="rounded-2xl border p-4">Loading item {id}...</div>
		{:then objectData}
			<a href={`/${objectData.objectID}`} class="block rounded-2xl border p-4 shadow-sm hover:shadow-md">
				{#if objectData.primaryImageSmall}
					<img src={objectData.primaryImageSmall} alt={objectData.title} class="mb-3 h-48 w-full rounded-xl object-cover"/>
				{/if}

				<h2 class="font-bold">{objectData.title}</h2>
				<p class="text-sm text-gray-600">{objectData.artistDisplayName || 'Unknown artist'}</p>
			</a>
		{:catch error}
			<div class="rounded-2xl border border-red-300 p-4 text-red-600"> {error.message}</div>
		{/await}
	{/each}
</div>