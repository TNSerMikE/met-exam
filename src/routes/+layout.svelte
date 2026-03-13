<script lang="ts">
	import './layout.css';
	let { children } = $props();
</script>

<div class="mx-auto max-w-6xl px-4 py-6">
	<nav class="mb-8 flex flex-wrap gap-4 border-b pb-4">
		<a href="/" class="font-semibold hover:underline">Home</a>
	</nav>
	{@render children()}
</div>