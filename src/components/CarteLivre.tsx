import { StyleSheet, Text, View } from 'react-native';

import { Livre, Statut } from '@/types/livre';

type Props = {
  livre: Livre;
};

const couleurs: Record<Statut, string> = {
  A_LIRE: '#9E9E9E',
  EN_COURS: '#1E88E5',
  LU: '#43A047',
};

const libelles: Record<Statut, string> = {
  A_LIRE: 'À lire',
  EN_COURS: 'En cours',
  LU: 'Lu',
};

export default function CarteLivre({ livre }: Props) {
  return (
    <View style={styles.carte}>
      <View style={styles.infos}>
        <Text style={styles.titre}>{livre.titre}</Text>
        <Text style={styles.auteur}>{livre.auteur}</Text>
        <Text style={styles.genre}>{livre.genre}</Text>
      </View>
      <View style={[styles.badge, { backgroundColor: couleurs[livre.statut] }]}>
        <Text style={styles.badgeTexte}>{libelles[livre.statut]}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  carte: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  infos: {
    flex: 1,
  },
  titre: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  auteur: {
    color: '#555555',
  },
  genre: {
    marginTop: 4,
    fontSize: 12,
    color: '#888888',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeTexte: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
