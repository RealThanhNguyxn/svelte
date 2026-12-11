<script lang="ts">
	let count = $state(0);
</script>

<svelte:boundary>
	{const doubled = $derived(await Promise.resolve(count * 2))}
	<button onclick={() => count++}>increment</button>
	<output>{doubled}</output>
	{#if $effect.pending()}
		<p>pending</p>
	{/if}
</svelte:boundary>
