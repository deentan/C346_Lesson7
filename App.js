import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Exercise1 />
      <Exercise2 />
      <Exercise3A />
      <Exercise3B />
      <Exercise3C />
      <Exercise3D />
      <Exercise3E />
      <Exercise4 />
      <StatusBar style="auto" />
    </View>
  );
}

const Exercise1 = () => {
  return (
    <View style={{ marginTop: 30 }}>
      <Text style={{ fontSize: 24 }}>RP Values</Text>
      <Text style={{ color: 'green' }}>Excellence</Text>
      <Text style={{ backgroundColor: 'yellow' }}>Customer-Centric</Text>
      <Text style={{ fontStyle: 'italic' }}>Integrity</Text>
      <Text style={{ textAlign: 'center' }}>Teamwork</Text>
      <Text style={{ backgroundColor: 'black', color: 'white' }}>Enterprising</Text>
    </View>
  );
};

const Exercise2 = () => {
  return (
    <View>
      <View style={styles.greenBox}>
        <Text style={[styles.boxText, styles.title]}>Who We Are</Text>
      </View>
      <View style={styles.greenBox}>
        <Text style={styles.boxText}>Our People</Text>
      </View>
      <View style={styles.greenBox}>
        <Text style={styles.boxText}>Our Campus</Text>
      </View>
    </View>
  );
};

const Exercise3A = () => {
  return (
    <View style={{ flexDirection: 'row' }}>
      <View style={styles.greenBox}>
        <Text style={[styles.boxText, styles.title, { backgroundColor: 'powderblue' }]}>Child One</Text>
      </View>
      <View style={styles.greenBox}>
        <Text style={[styles.boxText, { backgroundColor: 'skyblue' }]}>Child Two</Text>
      </View>
      <View style={styles.greenBox}>
        <Text style={[styles.boxText, { backgroundColor: 'steelblue' }]}>Child Three</Text>
      </View>
    </View>
  );
};

const Exercise3B = () => {
  return (
    <View style={styles.parent}>
      <Text style={[styles.child, { flex: 1, backgroundColor: 'powderblue' }]}>Child One</Text>
      <Text style={[styles.child, { flex: 1, backgroundColor: 'skyblue' }]}>Child Two</Text>
      <Text style={[styles.child, { flex: 1, backgroundColor: 'steelblue' }]}>Child Three</Text>
    </View>
  );
};

const Exercise3C = () => {
  return (
    <View style={styles.parent}>
      <Text style={[styles.child, { backgroundColor: 'powderblue', maxWidth: 90 }]}>Child One</Text>
      <Text style={[styles.child, { backgroundColor: 'skyblue' }]}>Child Two</Text>
      <Text style={[styles.child, { backgroundColor: 'steelblue', maxHeight: 120 }]}>Child Three</Text>
    </View>
  );
};

const Exercise3D = () => {
  return (
    <View style={styles.parent}>
      <Text style={[styles.child, { flex: 1, backgroundColor: 'powderblue' }]}>Child One</Text>
      <Text style={[styles.child, { flex: 2, backgroundColor: 'skyblue' }]}>Child Two</Text>
      <Text style={[styles.child, { flex: 3, backgroundColor: 'steelblue' }]}>Child Three</Text>
    </View>
  );
};

const Exercise3E = () => {
  return (
    <View style={[styles.parent, { justifyContent: 'space-around' }]}>
      <Text style={[styles.child, { backgroundColor: 'powderblue' }]}>Child One</Text>
      <Text style={[styles.child, { backgroundColor: 'skyblue' }]}>Child Two</Text>
      <Text style={[styles.child, { backgroundColor: 'steelblue' }]}>Child Three</Text>
    </View>
  );
};

const Exercise4 = () => {
  return (
    <View style={styles4.parent}>
      <View style={[styles4.child, { backgroundColor: 'powderblue' }]} />
      <View style={[styles4.child, { backgroundColor: 'skyblue' }]} />
      <View style={[styles4.child, { backgroundColor: 'steelblue' }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  greenBox: {
    width: 100,
    height: 100,
    marginTop: 30,
    backgroundColor: 'green',
    borderColor: 'black',
    borderWidth: 1,
  },
  boxText: {
    textAlign: 'center',
    color: 'white',
  },
  title: {
    fontWeight: 'bold',
  },
  parent: {
    flex: 1,
    flexDirection: 'column',
  },
  child: {
    flex: 1,
    padding: 3,
    textAlign: 'center',
    color: 'white',
  },
});

const styles4 = StyleSheet.create({
  parent: {
    backgroundColor: 'whitesmoke',
    marginTop: 30,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  child: {
    width: 80,
    height: 80,
    margin: 5,
  },
});
