import { Link } from 'expo-router';
import { FlatList, Pressable, StyleSheet } from 'react-native';

import CarteLivre from '@/components/CarteLivre';
import { Livre } from '@/types/livre';
import donnees from '../../../server/db.seed.json';

const livres = donnees.livres as Livre[];

export default function Bibliotheque() {
  return (
    <FlatList
      style={styles.liste}
      data={livres}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <Link href={`/livres/${item.id}`} asChild>
          <Pressable>
            <CarteLivre livre={item} />
          </Pressable>
        </Link>
      )}
    />
  );
}

const styles = StyleSheet.create({
  liste: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },
});
