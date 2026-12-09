import { StyleSheet, Text, View } from 'react-native';

export default function Bibliotheque() {
  return (
    <View style={styles.container}>
      <Text>Bibliothèque</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
