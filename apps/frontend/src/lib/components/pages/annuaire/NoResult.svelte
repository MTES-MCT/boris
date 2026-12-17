<script lang="ts">
  import annuaireManager from '$lib/managers/annuaire.svelte';
</script>

{#if annuaireManager.housingType !== 'all'}
  <p>
    Aucun programme ne correspond à ce filtre dans cette zone. Sélectionnez «
    Tous » pour voir tous les programmes à proximité.
  </p>
{:else}
  <p>
    Nous n'avons pas connaissance de l'existence d'un programme dans un rayon
    proche de la localisation demandée. Si c'est une erreur, n'hésitez pas à <a
      href="/nous-contacter"
      class="fr-link">
      nous contacter
    </a>
    !
  </p>
{/if}
