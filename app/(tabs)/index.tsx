// App.js
import { useState, useEffect } from "react";
import {
  View, Text, TextInput, Button,
  FlatList, Image, StyleSheet, Alert
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { db } from "../../DB/firebaseConfig";
import { collection, addDoc, getDocs, orderBy, query } from "firebase/firestore";

export default function App() {
  const [nota, setNota] = useState("");         // texto que escribe el usuario
  const [foto, setFoto] = useState(null);       // URI de la foto tomada
  const [entradas, setEntradas] = useState([]); // lista guardada en Firebase

  useEffect(() => {
    cargarEntradas();
  }, []);

  async function cargarEntradas() {
    const q = query(collection(db, "entradas"), orderBy("fecha", "desc"));
    const snapshot = await getDocs(q);
    const lista = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setEntradas(lista);
  }

  async function abrirCamara() {
    const permiso = await ImagePicker.requestCameraPermissionsAsync();
    if (!permiso.granted) {
      Alert.alert("Necesitamos permiso para usar la cámara");
      return;
    }
    const resultado = await ImagePicker.launchCameraAsync({ base64: true });
    if (!resultado.canceled) {
      setFoto(resultado.assets[0]); 
    }
  }

  async function guardar() {
    if (!nota || !foto) {
      Alert.alert("Escribe una nota y toma una foto primero");
      return;
    }
    await addDoc(collection(db, "entradas"), {
      nota: nota,
      foto: foto.uri,       
      fecha: new Date()
    });
    setNota("");             
    setFoto(null);          
    cargarEntradas();        
  }

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Mi Diario de Fotos</Text>
      <Button title="Tomar foto" onPress={abrirCamara} />
      {foto && (
        <Image source={{ uri: foto.uri }} style={estilos.preview} />
      )}
      <TextInput
        style={estilos.input}
        placeholder="Escribe una nota..."
        value={nota}
        onChangeText={setNota}
      />
      <Button title="Guardar entrada" onPress={guardar} color="green" />

      <Text style={estilos.subtitulo}>Entradas guardadas:</Text>
      <FlatList
        data={entradas}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={estilos.tarjeta}>
            <Image source={{ uri: item.foto }} style={estilos.imagenLista} />
            <Text>{item.nota}</Text>
          </View>
        )}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: "#fff" },
  titulo: { fontSize: 22, fontWeight: "bold", marginBottom: 16 },
  subtitulo: { fontSize: 16, fontWeight: "bold", marginTop: 20, marginBottom: 8 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, marginVertical: 10 },
  preview: { width: "100%", height: 200, borderRadius: 8, marginVertical: 10 },
  tarjeta: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 12, padding: 8, borderWidth: 1, borderColor: "#eee", borderRadius: 8 },
  imagenLista: { width: 60, height: 60, borderRadius: 6 },
});