import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Livre } from '@/types/livre';
import { Session } from '@/types/session';
import donnees from '../../../server/db.seed.json';

const livres = donnees.livres as Livre[];
const sessions = donnees.sessions as Session[];

export default function DetailLivre() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const livre = livres.find((l) => l.id === Number(id));

  if (!livre) return <Text>Livre introuvable.</Text>;

  const sessionsDuLivre = sessions.filter((s) => s.livreId === livre.id);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: livre.titre }} />
      <Text style={styles.auteur}>{livre.auteur}</Text>
      <Text>Genre : {livre.genre}</Text>
      <Text>Pages : {livre.nbPages}</Text>
      <Text>Statut : {livre.statut}</Text>

      <Text style={styles.sousTitre}>Sessions de lecture</Text>
      {sessionsDuLivre.length === 0 && <Text>Aucune session pour ce livre.</Text>}
      {sessionsDuLivre.map((s) => (
        <Text key={s.id}>
          {s.date} : {s.pagesLues} pages
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 4,
  },
  auteur: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  sousTitre: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
