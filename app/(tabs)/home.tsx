import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, FlatList, ActivityIndicator, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import { collection, getDocs } from 'firebase/firestore'; // Import fungsi ambil data
import { auth, db } from '../../firebaseConfig';

// Kita definisikan bentuk datanya sesuai gambar database Anda
interface Mahasiswa {
  id: string;
  nama: string;
  nim: string;
  jurusan: string;
  ipk: number;
  semester: number;
}

export default function HomeScreen() {
  const router = useRouter();
  const [mahasiswaList, setMahasiswaList] = useState<Mahasiswa[]>([]);
  const [loading, setLoading] = useState(true);

  // Fungsi Logout
  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace('/login');
    } catch (error) {
      console.error("Gagal logout:", error);
    }
  };

  // Fungsi Mengambil Data dari Firestore
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // 1. Ambil referensi ke koleksi 'mahasiswa'
        const querySnapshot = await getDocs(collection(db, "mahasiswa"));
        
        // 2. Ubah format data agar bisa dibaca aplikasi
        const data = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Mahasiswa[];

        setMahasiswaList(data);
      } catch (error: any) {
        Alert.alert("Error", "Gagal mengambil data: " + error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Tampilan Loading saat data sedang ditarik
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={{marginTop: 10}}>Mengambil Data Mahasiswa...</Text>
      </View>
    );
  }

  // Tampilan Item (Kartu Mahasiswa)
  const renderItem = ({ item }: { item: Mahasiswa }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.nama}>{item.nama}</Text>
        <Text style={styles.nim}>{item.nim}</Text>
      </View>
      <Text style={styles.info}>Jurusan: {item.jurusan}</Text>
      <Text style={styles.info}>Semester: {item.semester}</Text>
      <Text style={styles.ipk}>IPK: {item.ipk}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header Custom */}
      <View style={styles.header}>
        <Text style={styles.title}>Data Mahasiswa</Text>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Daftar Data */}
      <FlatList
        data={mahasiswaList}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Tidak ada data mahasiswa.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50, // Untuk aman dari notch HP
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  title: { fontSize: 24, fontWeight: 'bold' },
  logoutButton: { backgroundColor: '#ff3b30', padding: 8, borderRadius: 5 },
  logoutText: { color: 'white', fontWeight: 'bold' },

  listContent: { padding: 20 },
  
  // Style Kartu
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, // Bayangan untuk Android
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  nama: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  nim: { fontSize: 16, color: '#666', fontWeight: '600' },
  info: { fontSize: 14, color: '#555', marginBottom: 4 },
  ipk: { fontSize: 14, fontWeight: 'bold', color: '#007AFF', marginTop: 5 },
  
  emptyText: { textAlign: 'center', marginTop: 50, color: 'gray' }
});

// import { StyleSheet, View, Text, Button } from 'react-native';
// import { useRouter } from 'expo-router';
// import { signOut } from 'firebase/auth';
// import { auth } from '../../firebaseConfig'; // Sesuaikan path '../..'

// export default function HomeScreen() {
//   const router = useRouter();

//   const handleLogout = async () => {
//     try {
//       await signOut(auth);
//       // Setelah logout, logic di _layout.tsx akan otomatis mendeteksi 
//       // dan melempar Anda kembali ke halaman Login.
//       router.replace('/login');
//     } catch (error) {
//       console.error("Gagal logout:", error);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Selamat Datang di Home!</Text>
//       <Text style={styles.subtitle}>Anda berhasil login.</Text>
      
//       <View style={styles.buttonContainer}>
//         <Button title="Logout (Keluar)" onPress={handleLogout} color="red" />
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 20,
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 10,
//   },
//   subtitle: {
//     fontSize: 16,
//     color: 'gray',
//     marginBottom: 30,
//   },
//   buttonContainer: {
//     marginTop: 20,
//     width: '100%',
//   }
// });

// import { Image } from 'expo-image';
// import { Platform, StyleSheet } from 'react-native';

// import { HelloWave } from '@/components/hello-wave';
// import ParallaxScrollView from '@/components/parallax-scroll-view';
// import { ThemedText } from '@/components/themed-text';
// import { ThemedView } from '@/components/themed-view';
// import { Link } from 'expo-router';

// export default function HomeScreen() {
//   return (
//     <ParallaxScrollView
//       headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
//       headerImage={
//         <Image
//           source={require('@/assets/images/partial-react-logo.png')}
//           style={styles.reactLogo}
//         />
//       }>
//       <ThemedView style={styles.titleContainer}>
//         <ThemedText type="title">WOY CAPEK!</ThemedText>
//         <HelloWave />
//       </ThemedView>
//       <ThemedView style={styles.stepContainer}>
//         <ThemedText type="subtitle">Step 1: Try it</ThemedText>
//         <ThemedText>
//           Edit <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText> to see changes.
//           Press{' '}
//           <ThemedText type="defaultSemiBold">
//             {Platform.select({
//               ios: 'cmd + d',
//               android: 'cmd + m',
//               web: 'F12',
//             })}
//           </ThemedText>{' '}
//           to open developer tools.
//         </ThemedText>
//       </ThemedView>
//       <ThemedView style={styles.stepContainer}>
//         <Link href="/modal">
//           <Link.Trigger>
//             <ThemedText type="subtitle">Step 2: Explore</ThemedText>
//           </Link.Trigger>
//           <Link.Preview />
//           <Link.Menu>
//             <Link.MenuAction title="Action" icon="cube" onPress={() => alert('Action pressed')} />
//             <Link.MenuAction
//               title="Share"
//               icon="square.and.arrow.up"
//               onPress={() => alert('Share pressed')}
//             />
//             <Link.Menu title="More" icon="ellipsis">
//               <Link.MenuAction
//                 title="Delete"
//                 icon="trash"
//                 destructive
//                 onPress={() => alert('Delete pressed')}
//               />
//             </Link.Menu>
//           </Link.Menu>
//         </Link>

//         <ThemedText>
//           {`Tap the Explore tab to learn more about what's included in this starter app.`}
//         </ThemedText>
//       </ThemedView>
//       <ThemedView style={styles.stepContainer}>
//         <ThemedText type="subtitle">Step 3: Get a fresh start</ThemedText>
//         <ThemedText>
//           {`When you're ready, run `}
//           <ThemedText type="defaultSemiBold">npm run reset-project</ThemedText> to get a fresh{' '}
//           <ThemedText type="defaultSemiBold">app</ThemedText> directory. This will move the current{' '}
//           <ThemedText type="defaultSemiBold">app</ThemedText> to{' '}
//           <ThemedText type="defaultSemiBold">app-example</ThemedText>.
//         </ThemedText>
//       </ThemedView>
//     </ParallaxScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   titleContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },
//   stepContainer: {
//     gap: 8,
//     marginBottom: 8,
//   },
//   reactLogo: {
//     height: 178,
//     width: 290,
//     bottom: 0,
//     left: 0,
//     position: 'absolute',
//   },
// });
