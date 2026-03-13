<script lang="ts">
	import type { PageData } from './$types';
	const { data }: { data: PageData } = $props();
</script>

<h2 class="text-2xl font-bold mb-4">Details:</h2>
<p>Medium: {data.medium}</p>
<p>Dimensions: {data.dimensions}</p>
<p>Artist Name: {data.artistDisplayName}</p>
<p>Artist Bio: {data.artistDisplayBio}</p>
<p>Department: {data.department}</p>
<p>Repository: {data.repository}</p>

<div class="space-y-4">
	<h1 class="text-3xl font-bold">{data.title}</h1>

	<p class="text-gray-600"> {data.artistDisplayName || 'Unknown artist'} </p>

	{#if data.primaryImage}
		<img src={data.primaryImage} alt={data.title} class="max-h-[36rem] w-full rounded-2xl object-contain"/>
	{:else}
		<p class="text-gray-500">No image available for this artwork.</p>
	{/if}
</div>