
import { useState } from "react";
import { StyleSheet, Text, TextInput, View,Button, ScrollView } from "react-native";

export default function App() {
  const [task, setTask] = useState(""); 
  // Dichiaro variabile di stato taskList come array vuoto
  const [taskList, setTaskList] = useState([]);

  // dichiaro event handler che gestisce l'aggiunta del singolo task nell'array di task
  const addTask = ()=>{
    
      // Aggiorno taskList: 
      // espando gli elementi aggiunti precedentemente nell'array 
      // e aggiungo l'ultimo task scritto
      setTaskList(prev=>[...prev, task ]); 
      console.log(taskList);
      

      // In questo modo ogni volta che aggiungo un task svouto il campo di input 
      // Ovvero appena aggiunto il task all'array il campo di input viene svuotato
      setTask("")
    
  }

  function handleTaskInpunt(enteredTask){
    console.log(enteredTask); 
    setTask(enteredTask); 
    
  }
  return (
    <View style={styles.appContainer}>
      
       <View style={styles.inputContainer}>
        <TextInput 
        style={styles.textInput} 
        placeholder="Inserisci task" 
        // In automatico ti passa il vlaore del testo inserito all'intenro della funzione che stai invocando
        onChangeText={handleTaskInpunt}
        value={task}
        />
        {/* Richiamo la funzione addTask tramite l'event listener onPress */}
        <Button title="Cliccami" onPress={addTask} disabled ={task===""}></Button>
      </View>
      <View style={styles.goalsContainer}>

      <ScrollView  >
        {/* Itero su taskList: 
          - tramite il map restitusico un nuvo array iterando sugli indici e sugl elementi dell'array
          e per ogni  elemento restiuisco un componente <Text> indicizzato per gli indici di ciascun elemento*/}
        {taskList.map((item,index)=>(
          <View style = {styles.taskItem} key={index}>

            <Text  style = {styles.taskText} >{item}</Text>
          </View>
        ))}
      </ScrollView> 
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#cccccc",
    width: "70%",
    padding: 8,
  },
  inputContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
    borderBottomWidth: 1,
    borderColor: "#cccccc",
  },
  goalsContainer: {
    flex: 4,
  },
  taskItem: {
    margin: 8,
    padding: 8, 
    borderRadius: 6,
    color: "#fff",
    backgroundColor: '#5e0acc'
  },
  taskText:{
    color: "#fff",
  }
});