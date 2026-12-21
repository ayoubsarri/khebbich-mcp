![KHEBBICH DZ · Assistant universitaire local](media/cover-khebicho.jpg)

[English](../README.md)　·　**Français**　·　[العربية](AR.md)

# Réviser avec KHEBBICH DZ

Retrouvez les chapitres d’un module, les sujets corrigés ou une salle d’examen depuis votre assistant IA. Le serveur fonctionne sur votre ordinateur.

**Version 0.1.0** · Les fichiers de cours et le catalogue ne sont pas inclus. Aucune adresse publique n’est préconfigurée. Vous pouvez tester la connexion sans catalogue.

## Installation

1. **Choisissez le format.** Importez [l’extension de bureau](https://github.com/ayoubsarri/khebbich-mcp/releases/latest/download/khebbich.mcpb) dans un client compatible MCPB. Elle est non signée. Pour un client local stdio, extrayez [l’archive ZIP](https://github.com/ayoubsarri/khebbich-mcp/releases/latest/download/khebbich-portable.zip), installez Node.js 22 ou plus récent et adaptez [la configuration](../client.example.json).
2. **Testez la connexion.** Laissez le catalogue vide. Demandez à l’assistant d’appeler `catalog_status`, puis `search_resources` avec le mot `algebra`. Un exercice fictif confirme que la connexion fonctionne.
3. **Ajoutez le catalogue.** Indiquez le chemin absolu du dossier contenant les deux fichiers `lookup-map.json` et `lookup-modules.json`, ou l’adresse HTTPS de confiance. Pour la version ZIP, utilisez `KHEBBICH_CATALOG`. Redémarrez l’assistant.

## Première recherche

> En L1 Informatique, semestre 1, retrouve Analyse 1. Donne-moi les chapitres à réviser et trois exercices corrigés avec leurs liens.

Les horaires correspondent à la session de janvier 2027. Vérifiez les dernières annonces de la faculté avant de vous déplacer.

Le serveur accepte 20 appels par minute et une requête à la fois. Les liens externes peuvent nécessiter une autorisation. Votre assistant peut transmettre les résultats à son fournisseur IA.

[Exemples des six outils](TOOLS.md) · [Vérifier les téléchargements](https://github.com/ayoubsarri/khebbich-mcp/releases/latest)