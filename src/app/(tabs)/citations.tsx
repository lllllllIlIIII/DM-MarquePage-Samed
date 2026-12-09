import { StyleSheet, Text, View } from 'react-native';

export default function Citations() {
  return (
    <View style={styles.container}>
      <Text>Mes citations</Text>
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
