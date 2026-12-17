<script lang="ts">
  import Autocomplete from '$components/common/Autocomplete.svelte';
  import Radius from '$components/pages/annuaire/Radius.svelte';
  import Toggle from '$components/pages/annuaire/Toggle.svelte';
  import annuaireManager from '$lib/managers/annuaire.svelte';
  import type { GeocodedResponse } from '$lib/utils/definitions';
  import { getGeocodedResponseLabel } from '$lib/utils/helpers';

  let autocompleteElementRef = $state<HTMLDivElement | null>(null);

  const handleAutocompleteSelect = async (
    suggestion: GeocodedResponse['properties'],
  ) => {
    annuaireManager.isListLoading = true;

    annuaireManager.autocompleteValue = getGeocodedResponseLabel(suggestion);

    annuaireManager.setListBrsDiffusionWebsites({
      coords: {
        latitude: suggestion?.y as number,
        longitude: suggestion?.x as number,
      },
    });

    annuaireManager.zoom = 12;
    annuaireManager.hasSearchedTroughAutocomplete = true;
    annuaireManager.updateMapView = true;

    if (annuaireManager.isMobile) {
      autocompleteElementRef?.scrollIntoView({ behavior: 'smooth' });
    }
  };
</script>

<div
  id="brs-diffusion-websites-filters"
  class="fr-container--fluid !overflow-visible [--input-background-color:white]">
  <div class="fr-grid-row fr-grid-row--gutters">
    <div
      bind:this={autocompleteElementRef}
      class={annuaireManager.viewType === 'list'
        ? 'fr-col-12 fr-col-md-6 fr-col-lg-8'
        : 'fr-col-12 fr-col-md-8 fr-col-lg-10'}>
      <Autocomplete
        bind:value={annuaireManager.autocompleteValue}
        label="Saisir la ville ou le code postal"
        placeholder="Bordeaux, Marseille, Paris"
        onSelect={handleAutocompleteSelect} />
    </div>
    <div
      class={annuaireManager.viewType === 'list'
        ? 'fr-col-12 fr-col-sm-6 fr-col-md-3 fr-col-md-3 fr-col-lg-2'
        : 'fr-hidden'}>
      <Radius />
    </div>
    <div
      class={`flex items-end ${
        annuaireManager.viewType === 'list'
          ? 'fr-col-12 fr-col-sm-6 fr-col-md-3 fr-col-lg-2'
          : 'fr-col-12 fr-col-md-4 fr-col-lg-2'
      }`}>
      <Toggle />
    </div>
  </div>

  <div
    role="group"
    aria-label="Type de logement"
    class="flex flex-wrap gap-2 fr-mt-2w">
    {#each ['all', 'new', 'old'] as const as type}
      <button
        type="button"
        class="housing-filter"
        aria-pressed={annuaireManager.housingType === type}
        onclick={() => {
          if (annuaireManager.housingType === type) return;
          annuaireManager.housingType = type;
          if (annuaireManager.hasSearchedTroughAutocomplete) {
            annuaireManager.setListBrsDiffusionWebsites({});
          }
        }}>
        {#if type !== 'all'}
          <span
            class="housing-pin {type}"
            aria-hidden="true">
          </span>
        {/if}
        {type === 'all' ? 'Tous' : type === 'new' ? 'Neuf' : 'Ancien'}
      </button>
    {/each}
  </div>

  <p
    class="fr-text--sm fr-mt-1w fr-mb-0"
    role="status"
    aria-atomic="true">
    {#if annuaireManager.viewType === 'list' && annuaireManager.isListLoading}
      Recherche de logements en cours…
    {:else if annuaireManager.listBrsDiffusionWebsites && annuaireManager.viewType === 'list'}
      <b>
        {annuaireManager.listBrsDiffusionWebsites?.totalCount} résultat{annuaireManager
          .listBrsDiffusionWebsites?.totalCount !== 1
          ? 's'
          : ''} pour votre recherche
      </b>
    {/if}
  </p>
</div>

<style>
  .housing-filter {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.375rem;
    padding: 0.375rem 0.875rem;
    min-height: 2.5rem;
    font-size: 0.875rem;
    font-weight: 600;
    background: white;
    color: var(--text-action-high-blue-france);
    box-shadow: inset 0 0 0 1px var(--border-default-grey);
  }
  .housing-filter:hover,
  .housing-filter[aria-pressed='true'] {
    background: var(--background-contrast-blue-france);
  }
  .housing-filter[aria-pressed='true'] {
    box-shadow: inset 0 0 0 2px currentColor;
  }
</style>
