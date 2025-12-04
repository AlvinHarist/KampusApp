import React, { useState } from 'react';
import { 
  View, Text, TextInput, Button, StyleSheet, Alert, ScrollView, KeyboardAvoidingView, Platform 
} from 'react-native';
import { router } from 'expo-router';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore'; 
import { auth, db } from '../firebaseConfig'; 

export default function RegisterScreen() {
  // 1. State untuk menampung semua inputan
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nama, setNama] = useState('');
  const [nim, setNim] = useState('');
  const [jurusan, setJurusan] = useState('');
  const [semester, setSemester] = useState('');
  const [ipk, setIpk] = useState('');
  
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    // 2. Validasi: Pastikan semua kotak terisi
    if (!email || !password || !nama || !nim || !jurusan || !semester || !ipk) {
      Alert.alert("Error", "Mohon lengkapi semua data.");
      return;
    }

    setLoading(true);
    try {
      // 3. Buat Akun Auth (Email & Password)
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // 4. Simpan Data Lengkap ke Firestore
      // Kita simpan di koleksi 'mahasiswa' agar muncul di Home
      // doc(db, "mahasiswa", user.uid) artinya ID dokumennya = ID User Login
      await setDoc(doc(db, "mahasiswa", user.uid), {
        nama: nama,
        nim: nim,
        jurusan: jurusan,
        // Ubah string ke number agar sesuai tipe data database
        semester: parseInt(semester), 
        ipk: parseFloat(ipk),
        email: user.email,
        createdAt: new Date().toISOString(),
      });

      Alert.alert("Sukses", "Data Mahasiswa Berhasil Disimpan!", [
        { text: "OK", onPress: () => router.replace('/(tabs)/home') }
      ]);
    } catch (error: any) {
      Alert.alert("Gagal Daftar", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    // KeyboardAvoidingView agar keyboard tidak menutupi inputan
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"} 
      style={{flex: 1}}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.header}>Daftar Mahasiswa</Text>
        
        {/* Input Email & Password */}
        <Text style={styles.label}>Akun</Text>
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {/* Input Data Diri */}
        <Text style={styles.label}>Data Pribadi</Text>
        <TextInput
          style={styles.input}
          placeholder="Nama Lengkap"
          value={nama}
          onChangeText={setNama}
        />
        <TextInput
          style={styles.input}
          placeholder="NIM"
          value={nim}
          onChangeText={setNim}
          keyboardType="numeric"
        />
        <TextInput
          style={styles.input}
          placeholder="Jurusan (Misal: Informatika)"
          value={jurusan}
          onChangeText={setJurusan}
        />
        
        <View style={styles.row}>
          <View style={styles.halfInputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Semester"
              value={semester}
              onChangeText={setSemester}
              keyboardType="numeric"
            />
          </View>
          <View style={styles.halfInputContainer}>
            <TextInput
              style={styles.input}
              placeholder="IPK (Misal: 3.8)"
              value={ipk}
              onChangeText={setIpk}
              keyboardType="numeric"
            />
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <Button 
            title={loading ? "Menyimpan Data..." : "Daftar Sekarang"} 
            onPress={handleRegister} 
            disabled={loading} 
          />
        </View>
        
        {/* Tombol untuk kembali ke login jika sudah punya akun */}
        <View style={{marginTop: 20, alignItems: 'center'}}>
           <Text style={{color: 'blue'}} onPress={() => router.back()}>Kembali ke Login</Text>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
    paddingTop: 50,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#333',
  },
  label: {
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
    color: '#666',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#fafafa',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInputContainer: {
    width: '48%',
  },
  buttonContainer: {
    marginTop: 20,
  }
});

// // app/register.tsx
// import React, { useState } from 'react';
// import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
// import { router } from 'expo-router';
// import { createUserWithEmailAndPassword } from 'firebase/auth';
// import { auth } from '../firebaseConfig';

// export default function RegisterScreen() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleRegister = async () => {
//     setLoading(true);
//     try {
//       await createUserWithEmailAndPassword(auth, email, password);
//       Alert.alert("Sukses", "Akun berhasil dibuat!", [
//         { text: "OK", onPress: () => router.replace('/(tabs)/home') }
//       ]);
//     } catch (error: any) {
//       Alert.alert("Gagal Daftar", error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.header}>Daftar Akun Baru</Text>
      
//       <TextInput
//         style={styles.input}
//         placeholder="Email"
//         value={email}
//         onChangeText={setEmail}
//         autoCapitalize="none"
//       />
//       <TextInput
//         style={styles.input}
//         placeholder="Password"
//         value={password}
//         onChangeText={setPassword}
//         secureTextEntry
//       />

//       <Button 
//         title={loading ? "Mendaftar..." : "Daftar Sekarang"} 
//         onPress={handleRegister} 
//         disabled={loading}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
//   header: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
//   input: { borderWidth: 1, borderColor: '#ccc', padding: 15, borderRadius: 8, marginBottom: 15 },
// });