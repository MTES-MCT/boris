<script lang="ts">
  import ArticlePage from '$components/pages/blog/ArticlePage.svelte';
  import type { ArticlePreview } from '$lib/utils/definitions';
  import { articles } from '$routes/blog/articles';

  const article = articles.find(
    (article) =>
      article.slug ===
      'pret-a-taux-zero-ptz-2026-conditions-montants-eligibilite',
  ) as ArticlePreview;
</script>

<ArticlePage {article}>
  <p class="fr-text--sm">
    <em>Mis à jour en décembre 2026 • Temps de lecture : 7 min</em>
  </p>
  <p>
    Devenir propriétaire reste le rêve de 8 Français·es sur 10* — mais la hausse
    des prix et des taux rend l'accès à la propriété de plus en plus difficile,
    surtout pour les ménages modestes et les primo-accédant·es.
  </p>
  <p>
    Le Prêt à Taux Zéro (PTZ) est une aide de l'État pour franchir ce cap : un
    prêt sans intérêts, sans frais de dossier, qui peut financer jusqu'à 50 % de
    votre achat.
  </p>
  <p>
    Ouverture aux acquéreurs en Bail Réel Solidaire (BRS), refonte au 1er avril
    2025, prolongation jusqu'en 2027, ... Le PTZ a connu de nombreuses
    évolutions récentes. Ce guide complet vous explique tout ce qu'il faut
    savoir pour en bénéficier en 2026.
  </p>
  <aside
    class="fr-callout fr-callout--blue-ecume fr-mt-4w"
    aria-labelledby="retenir-ptz">
    <h2
      id="retenir-ptz"
      class="fr-h4">
      📌 Ce qu'il faut retenir en un coup d'œil
    </h2>
    <ul class="!list-none !pl-0">
      <li>✅ Prolongé jusqu'au 31 décembre 2027</li>
      <li>
        ✅ Ouvert à l’achat ou à la construction de tous les logements neufs
        (appartements ET maisons) sur tout le territoire
      </li>
      <li>
        ✅ Ouvert à l’achat d’un logement ancien sous conditions de travaux
      </li>
      <li>✅ Jusqu'à 50 % du coût du projet financé sans intérêt</li>
    </ul>
  </aside>
  <h2 class="fr-mt-8w">Qu'est-ce que le Prêt à Taux Zéro (PTZ) ?</h2>
  <p>
    Le prêt à taux zéro (PTZ) est un prêt immobilier ne portant pas intérêt,
    consenti pour financer l'achat ou la construction d'un logement.
    L'emprunteur rembourse uniquement le capital, sans intérêts.
  </p>
  <p>
    Ce crédit immobilier est accordé par les établissements bancaires aux
    primo-accédants pour financer une partie de l'achat ou de la construction de
    leur <strong>résidence principale</strong>
    , et l’Etat se charge de payer les intérêts de ce prêt . Il est consenti sous
    conditions de ressources.
  </p>
  <p>
    Attention : le PTZ ne peut pas financer la totalité de votre projet d’accès
    à la propriété. Il intervient toujours en complément d'un prêt bancaire
    principal, d'un <a
      href="https://www.actionlogement.fr/le-pret-accession"
      class="fr-link">
      prêt Action Logement
    </a>
    , d'un
    <a
      href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22158"
      class="fr-link">
      Prêt d'Accession Sociale
    </a>
    (PAS) ou de tout autre financement.
  </p>
  <h2 class="fr-mt-8w">
    Quels logements sont éligibles au prêt à taux zéro (PTZ) ?
  </h2>
  <p>
    <strong>
      Depuis le 1er avril 2025, le PTZ s'applique à un éventail bien plus large
      de projets immobiliers :
    </strong>
  </p>
  <h3 class="fr-mt-4w">
    Logements neufs (appartements et maisons) — tout le territoire
  </h3>
  <p>
    Depuis 2025 : les maisons individuelles neuves sont désormais éligibles sur
    l'ensemble du territoire français, sans restriction de zone géographique.
    Avant cette réforme, le PTZ neuf était limité aux appartements situés en
    zones tendues (A, A bis, B1).
  </p>
  <ul>
    <li>Achat d'un appartement neuf (VEFA, habitat collectif)</li>
    <li>Construction ou achat d'une maison individuelle neuve</li>
    <li>Transformation d'un local existant en logement</li>
    <li>Acquisition d’un logement neuf location-accession (PSLA)</li>
    <li>Acquisition d’un logement neuf en Bail Réel Solidaire (BRS)</li>
  </ul>
  <aside
    class="fr-callout fr-callout--blue-ecume fr-mt-4w"
    aria-labelledby="brs-ptz">
    <h3 id="brs-ptz">
      🏠 Le bail réel solidaire et le PTZ : une combinaison gagnante
    </h3>
    <p>
      Le Bail Réel Solidaire et le Prêt à Taux Zéro forment un duo
      particulièrement puissant pour accéder à la propriété à moindre coût dans
      les zones où les prix sont élevés.
    </p>
    <p>
      Le BRS dissocie la valeur du terrain (conservé par un Organisme de Foncier
      Solidaire) de celle du bâti (que vous achetez). Cette dissociation vous
      permet d’accéder à la propriété prix réduit de 30 à 50 % par rapport au
      prix du marché, selon les secteurs. En contrepartie, vous versez une
      redevance mensuelle modérée à l'OFS (en général 1 à 3 €/m²/mois).
    </p>
    <p>
      La plateforme <a
        href="/"
        class="fr-link">
        BoRiS
      </a>
      est dédiée au bail réel solidaire (BRS), dispositif qui vous permet d’accéder
      à la propriété à un prix de vente inférieur au prix du marché.
    </p>
    <p>
      Les acheteurs en bail réel solidaire peuvent bénéficier du prêt à taux
      zéro s’il y sont éligibles et si ce logement est neuf.
    </p>
    <p>
      <strong>
        Si vous êtes éligibles au BRS et au PTZ vous pouvez combiner :
      </strong>
    </p>
    <ul>
      <li>Un prix d'achat réduit de 30 à 50 % via le BRS</li>
      <li>
        Un financement en partie sans intérêt - via le PTZ (jusqu'à 50 % du
        projet)
      </li>
      <li>Une TVA réduite à 5,5 % sur les logements neufs en BRS</li>
      <li>
        Des frais de notaire allégés (calculés sur la valeur du bâti uniquement)
      </li>
    </ul>
    <p>
      <a
        href="/simulateur-eligibilite/steps"
        class="fr-link">
        Simulez votre éligibilité au bail réel solidaire.
      </a>
    </p>
    <p>
      <a
        href="/simulateur-acquisition"
        class="fr-link">
        Simulez votre éligibilité au PTZ
      </a>
    </p>
  </aside>
  <h3 class="fr-mt-4w">
    Logements anciens avec travaux — zones B2 et C uniquement
  </h3>
  <p>
    Dans les zones moins tendues (B2 et C), le PTZ peut financer l'achat d'un
    logement ancien, à condition que des travaux de rénovation soient prévus
    pour un montant représentant au moins 25 % du coût total de l'opération ET
    que ces travaux améliorent significativement la performance énergétique du
    bien.
  </p>
  <h3 class="fr-mt-4w">Achat d'un logement social (HLM) que vous occupez</h3>
  <p>
    Les locataires du parc social qui souhaitent acheter leur logement actuel
    peuvent également bénéficier du PTZ.
  </p>
  <h2 class="fr-mt-8w">
    Qui peut bénéficier du prêt à taux zéro (PTZ) ? Conditions d'éligibilité
  </h2>
  <h3 class="fr-mt-4w">Condition 1 : être primo-accédant</h3>
  <p>
    Le PTZ est réservé aux primo-accédants, c'est-à-dire que pour être éligible
    au prêt à taux zéro, vous ne devez pas avoir été propriétaire de votre <strong>
      résidence principale
    </strong>
    au cours des deux dernières années. Cette règle s'applique à l'ensemble des occupants
    du futur logement.
  </p>
  <p>
    Dans le cas où vous avez connu une séparation, un handicap ou une
    catastrophe naturelle par exemple, vous entrez dans les cas particuliers qui
    permettent d'y accéder malgré tout.
  </p>
  <h3 class="fr-mt-4w">Condition 2 : respecter les plafonds de ressources</h3>
  <p>
    <strong>
      Vos revenus (revenu fiscal de référence de l'année N-2, soit 2024 pour une
      demande en 2026) ne doivent pas dépasser les plafonds suivants, qui
      varient selon la composition du foyer et la zone géographique du logement
      :
    </strong>
  </p>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex (Le tableau défilant doit être accessible au clavier.) -->
  <div
    class="fr-table fr-table--bordered"
    role="region"
    tabindex="0"
    aria-label="Plafonds de ressources PTZ par zone et composition du foyer">
    <table>
      <caption>
        Plafonds de ressources PTZ en vigueur (
        <a
          href="https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074096/LEGISCTA000023361850/"
          class="fr-link">
          décret n° 2025-299 du 29 mars 2025
        </a>
        )
      </caption>
      <thead>
        <tr>
          <th scope="col">Foyer</th>
          <th scope="col">Zone A / A bis</th>
          <th scope="col">Zone B1</th>
          <th scope="col">Zone B2</th>
          <th scope="col">Zone C</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">1 personne</th>
          <td>49 000 €</td>
          <td>34 500 €</td>
          <td>31 500 €</td>
          <td>28 500 €</td>
        </tr>
        <tr>
          <th scope="row">2 personnes</th>
          <td>73 500 €</td>
          <td>51 750 €</td>
          <td>47 250 €</td>
          <td>42 750 €</td>
        </tr>
        <tr>
          <th scope="row">3 personnes</th>
          <td>88 200 €</td>
          <td>62 100 €</td>
          <td>56 700 €</td>
          <td>51 300 €</td>
        </tr>
        <tr>
          <th scope="row">4 personnes</th>
          <td>102 900 €</td>
          <td>72 450 €</td>
          <td>66 150 €</td>
          <td>59 850 €</td>
        </tr>
        <tr>
          <th scope="row">5 personnes et +</th>
          <td>118 650 €</td>
          <td>83 475 €</td>
          <td>76 275 €</td>
          <td>68 925 €</td>
        </tr>
      </tbody>
    </table>
  </div>
  <p class="fr-text--xs">
    <em>
      Source : Décret n° 2025-299 du 29 mars 2025 — Art. D.31-10-3-1 du Code de
      la construction. La loi de finances 2026 ne modifie pas ces plafonds.
    </em>
  </p>
  <h3 class="fr-mt-4w">
    Condition 3 : occuper le logement comme résidence principale
  </h3>
  <p>
    Le bien acheté doit devenir votre <strong>résidence principale</strong>
    . sous certaines conditions (mobilité professionnelle, invalidité, etc.). Attention,
    si le logement est acheté dans le cadre du dispositif de Bail Réel Solidaire
    (BRS), la location est généralement interdite.
  </p>
  <h2 class="fr-mt-8w">
    Quel montant de prêt à taux zéro (PTZ) puis-je obtenir ?
  </h2>
  <p>Le montant du PTZ en fonction de quatre paramètres combinés,</p>
  <ul>
    <li>votre tranche de revenus</li>
    <li>la zone du logement</li>
    <li>le type de bien (neuf ou ancien avec travaux)</li>
    <li>le nombre de personnes dans le foyer.</li>
  </ul>
  <h3 class="fr-mt-4w">
    La quotité : quelle part du projet le prêt à taux zéro (PTZ) finance-t-il ?
  </h3>
  <p>
    Pour l’achat d’appartements neufs et de logements collectifs : la quotité
    peut atteindre 50 % du coût total pour les ménages les plus modestes
    (tranche 1), 40 % pour la tranche 2, 20 % pour la tranche 4.
  </p>
  <p>
    Pour l’achat de maisons individuelles neuves : les quotités sont légèrement
    différentes : 30 % pour la tranche 1, 20 % pour les tranches 2 et 3, 10 %
    pour la tranche 4.
  </p>
  <p>
    Pour l’achat de logements anciens avec travaux (zones B2 et C) : jusqu'à 50
    % du coût de l'opération dans la limite de 132 000 €. Pour connaître la zone
    de votre logement, référez vous à <a
      href="https://www.service-public.gouv.fr/simulateur/calcul/zonage-abc"
      class="fr-link">
      ce simulateur
    </a>
    .
  </p>
  <h3 class="fr-mt-4w">Le plafond d'opération</h3>
  <p>
    Le coût total de votre projet est retenu dans la limite d'un plafond qui
    varie selon la zone et la composition du foyer. En 2025-2026, ce plafond est
    compris entre 79 000 € (pour une personne seule en zone C) et 315 000 €
    (pour un foyer de 5 personnes en zone A bis).
  </p>
  <p>
    Exemple concret : un couple avec 2 enfants (4 personnes) achète un
    appartement neuf à Lyon (zone A) pour 280 000 €. Avec un plafond d'opération
    de 252 000 € et une quotité de 40 %, ils peuvent obtenir jusqu'à 100 800 €
    de PTZ. Ils n'empruntent plus que 179 200 € à leur banque.
  </p>
  <h2 class="fr-mt-8w">Remboursement du PTZ : comment ça marche ?</h2>
  <p>
    Le PTZ présente une spécificité avantageuse : son remboursement est différé
    selon vos revenus.
  </p>
  <p>
    La durée pendant laquelle vous ne remboursez pas le prêt à taux zéro —
    appelée période de différé — varie en fonction de vos ressources.
  </p>
  <p>
    Plus vos ressources sont modestes, plus la période pendant laquelle vous ne
    remboursez pas le PTZ est longue — ce qui réduit votre charge financière au
    démarrage.
  </p>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex (Le tableau défilant doit être accessible au clavier.) -->
  <div
    class="fr-table fr-table--bordered"
    role="region"
    tabindex="0"
    aria-label="Remboursement du PTZ par tranche de revenus">
    <table>
      <caption>
        Différé et durée de remboursement du PTZ par tranche de revenus
      </caption>
      <thead>
        <tr>
          <th scope="col">Tranche de revenus</th>
          <th scope="col">Différé (pas de remboursement)</th>
          <th scope="col">Durée de remboursement</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Tranche 1 (revenus les plus modestes)</th>
          <td>15 ans</td>
          <td>10 ans</td>
        </tr>
        <tr>
          <th scope="row">Tranche 2</th>
          <td>12 ans</td>
          <td>13 ans</td>
        </tr>
        <tr>
          <th scope="row">Tranche 3</th>
          <td>10 ans</td>
          <td>15 ans</td>
        </tr>
        <tr>
          <th scope="row">Tranche 4 (revenus les plus élevés)</th>
          <td>0 (pas de différé)</td>
          <td>20 ans</td>
        </tr>
      </tbody>
    </table>
  </div>
  <p>
    <strong>
      <em>
        Durée totale du PTZ : 20 à 25 ans maximum. Pas d'intérêts à aucun
        moment.
      </em>
    </strong>
  </p>
  <p>
    Le lissage des prêts permet d'harmoniser les mensualités de votre PTZ et de
    votre prêt principal pour éviter un « saut de mensualité » au moment où le
    PTZ commence à être remboursé.
  </p>
  <h2 class="fr-mt-8w">PTZ et autres aides : quels cumuls sont possibles ?</h2>
  <p>
    <strong>
      Le PTZ est un prêt complémentaire par nature. Il se cumule avec de
      nombreux autres dispositifs, par exemple :
    </strong>
  </p>
  <ul>
    <li>Prêt bancaire classique (obligatoire pour compléter le financement)</li>
    <li>
      <a
        href="https://www.actionlogement.fr/le-pret-accession"
        class="fr-link">
        Prêt Action Logement
      </a>
      (pour les salariés du secteur privé, jusqu'à 30 000 € à 1 %)
    </li>
    <li>
      <a
        href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22158"
        class="fr-link">
        Prêt d'Accession Sociale
      </a>
      (PAS)
    </li>
    <li>
      Aides locales des collectivités territoriales (certaines métropoles
      proposent des subventions complémentaires)
    </li>
  </ul>
  <h2 class="fr-mt-8w">Comment demander un prêt à taux zéro ?</h2>
  <p>
    Le PTZ n'est pas accordé directement par l'État mais par des établissements
    bancaires ayant signé une convention avec l'État. Toutes les banques ne le
    proposent pas systématiquement.
  </p>
  <h3 class="fr-mt-4w">Les étapes clés</h3>
  <ol>
    <li>
      Vérifiez votre éligibilité.
      <ol type="a">
        <li>
          Si vous souhaitez combiner le BRS et le PTZ, utilisez notre <a
            href="/simulateur-acquisition"
            class="fr-link">
            simulateur complet
          </a>
          !
        </li>
        <li>
          Si vous n’achetez pas en BRS, utilisez le <a
            href="https://www.anil.org/outils/outils-de-calcul/votre-pret-a-taux-zero/"
            class="fr-link">
            simulateur PTZ de l’ANIL
          </a>
        </li>
      </ol>
    </li>
    <li>
      Rassemblez vos justificatifs : avis d'imposition N-2, pièce d'identité,
      compromis de vente ou contrat de réservation
    </li>
    <li>
      Déposez votre dossier auprès d'une banque proposant le PTZ (Caisse
      d'Épargne, Crédit Agricole, BNP Paribas, La Banque Postale, Banque
      Populaire, Crédit Mutuel, LCL, CIC...)
    </li>
    <li>
      Montez un plan de financement complet incluant votre PTZ et votre prêt
      principal
    </li>
  </ol>
  <p>
    À noter : le dossier de demande de prêt à taux zéro doit être déposé avant
    la signature de l'acte authentique chez le notaire. Il n'est pas possible de
    demander un PTZ après avoir finalisé l'achat du logement.
  </p>
  <aside
    class="fr-callout fr-callout--blue-ecume fr-mt-8w"
    aria-labelledby="simulateur-ptz">
    <h2 id="simulateur-ptz">
      Dans le cadre d’un achat en BRS, simulez votre prêt à taux zéro (PTZ) sur
      BoRiS
    </h2>
    <p>La plateforme BoRiS propose un simulateur qui vous permet de :</p>
    <ul>
      <li>Tester votre éligibilité au PTZ en quelques clics</li>
      <li>Estimer le montant de PTZ auquel vous pouvez prétendre</li>
      <li>Visualiser le lissage de vos prêts (PTZ + prêt principal)</li>
      <li>Calculer le coût total d'un achat en BRS vs un achat classique</li>
    </ul>
    <p>
      <a
        href="/simulateur-acquisition"
        class="fr-link">
        Accéder au simulateur PTZ BoRiS
      </a>
    </p>
  </aside>
  <h2 class="fr-mt-8w">
    FAQ : les questions les plus fréquentes sur le prêt à taux zéro (PTZ)
  </h2>
  <h3 class="fr-mt-4w">
    Peut-on bénéficier du prêt à taux zéro si on a déjà été propriétaire ?
  </h3>
  <p>
    Oui, à condition de ne pas avoir été propriétaire de votre <strong>
      résidence principale
    </strong>
    au cours des deux dernières années. En outre, les personnes en situation de handicap
    ou les victimes d'une catastrophe ayant rendu leur logement inhabitable peuvent
    bénéficier du PTZ sans cette contrainte.
  </p>
  <h3 class="fr-mt-4w">
    Le prêt à taux zéro est-il valable dans toute la France ?
  </h3>
  <p>
    Pour les logements neufs : oui, depuis le 1er avril 2025. Pour les logements
    anciens avec travaux : uniquement en zones B2 et C.
  </p>
  <p>
    <a
      href="https://www.service-public.gouv.fr/simulateur/calcul/zonage-abc"
      class="fr-link">
      Connaître ma zone
    </a>
  </p>
  <h3 class="fr-mt-4w">
    Peut-on louer un logement acheté avec un prêt à taux zéro ?
  </h3>
  <p>
    Non, dans les premières années. Le logement doit être occupé comme <strong>
      résidence principale
    </strong>
    . Des exceptions existent (mutation professionnelle, divorce, invalidité, etc.)
    après une durée minimale d'occupation. Passé 6 ans, une mise en location peut
    être autorisée par votre établissement bancaire.
  </p>
  <h3 class="fr-mt-4w">
    Le prêt à taux zéro couvre-t-il les frais de notaire ?
  </h3>
  <p>Non.</p>
  <p>
    Les frais d'acte notarié, droits d'enregistrement et frais d'agence ne sont
    pas inclus dans le coût de l'opération retenu pour le calcul du PTZ.
  </p>
  <h3 class="fr-mt-4w">Quelle banque choisir pour son prêt à taux zéro ?</h3>
  <p>
    Comparez les offres de plusieurs établissements. Au-delà du PTZ lui-même
    (conditions fixes), la compétition porte sur le taux du prêt principal
    complémentaire, le coût de l'assurance emprunteur et les conditions de
    remboursement anticipé.
  </p>
  <h3 class="fr-mt-4w">
    Quel est le montant maximum du prêt à taux zéro en 2026
  </h3>
  <p>
    Le montant maximum dépend de votre zone, de la composition de votre foyer et
    du type de logement.
  </p>
  <p>
    Par exemple, il peut atteindre 157 500 € pour un foyer de 5 personnes en
    zone A bis achetant un appartement neuf (50 % de 315 000 €).
  </p>
  <p>
    Pour un logement ancien avec travaux, le montant du crédit immobilier PTZ
    est calculé sur le coût total de l'opération incluant les travaux, qui
    doivent être réalisés par des professionnels et améliorer la performance
    énergétique du logement. L'emprunteur doit fournir un devis détaillé au
    moment de la demande de prêt.
  </p>
  <p>
    Cadre d’un achat en BRS : <a
      href="/simulateur-acquisition"
      class="fr-link">
      Utilisez le simulateur BoRiS pour calculer votre montant exact
    </a>
  </p>
  <p>
    Cadre d’un achat hors BRS : <a
      href="https://www.anil.org/outils/outils-de-calcul/votre-pret-a-taux-zero/"
      class="fr-link">
      Utilisez le simulateur de l’ANIL
    </a>
  </p>
  <h3 class="fr-mt-4w">
    PTZ et prêt immobilier classique : comment les combiner ?
  </h3>
  <p>
    Le PTZ ne peut pas financer seul l'achat de votre <strong>
      résidence principale
    </strong>
    : il intervient toujours en complément d'un crédit immobilier principal. Concrètement,
    vous remboursez deux prêts en parallèle — votre prêt immobilier classique et
    votre PTZ — mais pas nécessairement au même moment, puisque le remboursement
    du PTZ est différé selon vos ressources.
  </p>
  <p>
    Pendant la période de différé, vous ne remboursez que votre prêt principal.
    Quand le différé se termine et que le PTZ commence à être remboursé, vos
    mensualités totales augmentent d'un coup. Pour éviter cette hausse brutale,
    votre banque peut proposer un lissage des deux prêts : les mensualités de
    votre crédit principal sont ajustées pour que votre charge mensuelle reste
    stable sur toute la durée de remboursement. C'est une option à demander
    systématiquement à votre conseiller.
  </p>
  <h2 class="fr-mt-8w">Conclusion</h2>
  <p>
    Le Prêt à Taux Zéro reste en 2026 l'un des leviers les plus puissants pour
    concrétiser un premier achat immobilier. Prolongé jusqu'à fin 2027, élargi à
    l'ensemble du territoire et à tous les types de logements neufs.
  </p>
  <p>
    Si vous êtes primo-accédant, commencez par vérifier votre éligibilité et
    simuler votre montant de PTZ. Si vous êtes déjà propriétaire, vérifiez les
    conditions particulières qui s’appliquent.
  </p>
  <p>
    Et si vous cherchez un logement 30 à 50% moins cher, les biens en Bail Réel
    Solidaire visibles sur BoRiS méritent tout particulièrement votre attention
    : combinés au PTZ, ils peuvent rendre propriétaire des ménages qui pensaient
    que c'était hors de portée.
  </p>
  <aside
    class="fr-callout fr-callout--blue-ecume fr-mt-8w"
    aria-labelledby="ressources-ptz">
    <h2
      id="ressources-ptz"
      class="fr-h4">
      🔗 Ressources utiles
    </h2>
    <ul>
      <li>
        <a
          href="/simulateur-acquisition"
          class="fr-link">
          Simulateur des coûts d’acquisition en BRS
        </a>
        : boris.beta.gouv.fr (inclut le PTZ)
      </li>
      <li>
        <a
          href="https://www.service-public.gouv.fr/simulateur/calcul/zonage-abc"
          class="fr-link">
          Vérifier la zone de votre logement
        </a>
        : service-public.fr (simulateur de zonage ABC)
      </li>
      <li>
        Textes officiels :
        <ul>
          <li>
            <a
              href="https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074096/LEGISCTA000023361850/"
              class="fr-link">
              Décret n° 2025-299 du 29 mars 2025
            </a>
          </li>
        </ul>
      </li>
      <li>
        Informations officielles sur le PTZ :
        <ul>
          <li>
            <a
              href="https://www.economie.gouv.fr/particuliers/gerer-mon-argent/emprunter-et-sassurer/pret-taux-zero-ptz-tout-ce-quil-faut-savoir"
              class="fr-link">
              economie.gouv.fr
            </a>
          </li>
          <li>
            <a
              href="https://www.service-public.gouv.fr/particuliers/vosdroits/F10871"
              class="fr-link">
              Service Public
            </a>
          </li>
          <li>
            <a
              href="https://www.anil.org/outils/outils-de-calcul/votre-pret-a-taux-zero/"
              class="fr-link">
              ANIL (Agence nationale pour l'information sur le logement)
            </a>
          </li>
        </ul>
      </li>
    </ul>
  </aside>
  <p class="fr-text--xs fr-mt-4w">
    <em>*Selon les données de l'Institut Montaigne, en 2025</em>
  </p>
</ArticlePage>

<style>
  .fr-table {
    overflow-x: auto;
  }

  table {
    min-width: 36rem;
  }

  .fr-table > table thead {
    background-color: var(--background-action-high-blue-france);
    color: var(--text-inverted-blue-france);
  }

  td {
    white-space: nowrap;
  }
</style>
