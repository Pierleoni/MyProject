import { useState } from "react";
import {
  Button,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";


export default function App() {
  // Dichiaro variabile di stato e la inizializzo come stringa "Ciao"
  const [messaggio, setMessaggio] = useState("Ciao");
  const [visible, setVisible] = useState(false);
  const [nome, setNome] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [cont, setCont] = useState(0);

  // Dichiaro e variaibli di stato
  // Le primo 2 le inizializzo come stringhe vuote
  const [numero, setNumero] = useState("");
  const [num, setNum] = useState("");
  // Dichiaro somma e la inizializzo come null
  const [somma, setSomma] = useState(null);

  const sum = Number(numero) + Number(num)

  const dati = [
    { id: "1", nome: "Mario" },
    { id: "2", nome: "Rob" },
    { id: "3", nome: "Gino" },
  ];
  return (
    <View style={styles.appContainer}>
      <Text>App Todo-List</Text>
      <View style = {styles.inputContainer}>

      {/* <Text>Testo Esempio</Text> */}
      <TextInput  placeholder="Inserisci Task" style = {styles.textInput}/>
      <Button title = "Cliccami"></Button>
      </View>
      <View style = {styles.goalsContainer}>
        <Text>Lista task...</Text>
      </View>
      
      
      {/* <Text>{nome}</Text>
      {visible && <Text>{messaggio}</Text>}
      <TextInput
        placeholder="Inserisci testo"
        onChangeText={setNome}
        style={styles.inputText}
        value={nome}
      ></TextInput>
      <Button
        title="Cambia testo"
        // Tramite arrow function prendo il valore attuale dello stato e controllo
        // se prev è uguale al valore predefinito viene viasualizzata la nuova stringa
        // viceversa se la seconda stringa è quella visualizzata alla pressione del bottone viene ri-visualizzata la stringa "Ciao"
        onPress={() => setMessaggio(prev =>prev=== "Ciao"? "Ho premuto il pulsante": "Ciao")}
      />
      <Button
        title={visible ? "Nascondi" : "Visualizza"}
        onPress={() => setVisible(!visible)}
      />
      <Text>Valore del contatore: {cont}</Text>
      <Button title="Incrementa" color={"#af0505ff"} onPress={()=>setCont(prev=>prev+1)}/> 
      <Button title="Decrementa"  color={"#af0505ff"} onPress={()=>setCont(prev=>prev-1)}/> */}
        {/* L'attributo inputMode = "numeric" costringe l'utente ad inserire valori numerici nei campi di input
        in caso contrario restituisce NaN */}
      {/* <TextInput placeholder="Inserire il primo numero..."  inputMode="numeric" onChangeText={setNumero}></TextInput>
      <TextInput placeholder="Inserire il secondo numero..." inputMode="numeric" onChangeText={setNum}></TextInput> */}
      
      {/* L'onPress(concettualmente l'onClick); tramite il setter state setSomma faccio il casting delle due variabili di stato numero e num
      e converto  le stringhe in numeri */}
      {/* <Button title="Somma i numeri" color={"#af0505ff"}  onPress={()=>setSomma(Number(numero)+Number(num))}/>
      <Text>{sum}</Text>
      <Text>{somma}</Text>
      
      <View style={styles.containerList}>
        <FlatList
          data={dati}
          renderItem={(dato) => <Text>{dato.item.nome}</Text>}
          keyExtractor={(item) => item.id}
        />
      </View>
      <View style={styles.containerList}>
        <Button title="Apri" onPress={() => setOpenModal(true)}></Button>
        <Modal visible={openModal} animationType="slide">
          <View style = {{padding: 50}}>
            <Text>Sono una Modal</Text>
            <Button title="Chiudi" onPress={() => setOpenModal(false)}></Button>
          </View>
        </Modal>
      </View> */}
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    // 
    flex: 1,
    // gap: 20,
    backgroundColor: "#fff",
    // alignItems: "fl",
    // justifyContent: "center",
    // paddingHorizontal: 46,
    paddingTop: 50,
    paddingHorizontal: 16,
    // marginBottom : 300
  },
  // containerList: {
  //   flex: 2,
  //   backgroundColor: "#fff",
  //   alignItems: "center",
  //   justifyContent: "center",
  // },
  // inputText: {
  //   borderWidth: 1,
  //   padding: 10,
  // },
  textInput: {
    borderWidth: 1,
    backgroundColor: "#cccccc",
    width: "70%",
    padding : 8
  },
  inputContainer : {
    flexDirection : "row", 
    justifyContent: "space-between",
    // alignItems: "center",
    gap:5,
    padding :15
  },
  goalsContainer: {}
});