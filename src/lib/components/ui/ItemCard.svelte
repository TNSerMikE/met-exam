<script lang="ts">
	// This component is flexible enough for Wiki or Met
	let {
		title,
		description = '',
		image = '',
		href = '#'
	}: {
		title: string;
		description?: string;
		image?: string;
		href?: string;
	} = $props();
</script>

<a
	href={href}
	class="block rounded-2xl border p-4 shadow-sm transition hover:shadow-md active:scale-[0.99]"
>
	{#if image}
		<!-- Show image only if we actually have one -->
		<img src={image} alt={title} class="mb-4 h-48 w-full rounded-xl object-cover" />
	{/if}

	<h2 class="text-xl font-bold">{title}</h2>

	{#if description}
		<p class="mt-2 text-sm text-gray-600">{description}</p>
	{/if}
</a>