import React from 'react'
const TASKS_URL = "https://prova-its-web3-default-rtdb.firebaseio.com/tasks/"


// Dichiaro funzione asincrona che accetta in input il paramtero response 
async function handleResponse(response) {
  // Controllo: se il valore del parametro response della promise non è ok 
  if (!response.ok) {
    // Dichiaro constante errorText e gli assegno la conversione del valore di response in testo
    const errorText = response.text();
    // Lancio un nuovo errore dove restiuisco lo status code della response + il risultato della response convertita in testo
    throw new Error("Fire base error:" + response.status + " " + errorText);
  }
  // Altrimenti restiuisco la response e la converto in json
  return response.json();
}


// Dichiaro un altra funzione asincrona che simula una chiamata di tipo GET
export async function fetchTasks() {
  // Gestisco la logica in un blocco try...catch
  try {
    // dichiaro costante response a cui assegno una await fetch, come argomento metto l'url definito sopra + la stringa .json
    const response = await fetch(TASKS_URL + ".json");
    // dichiaro costante a cui assengo la chiamata asincrona di handleResponse; gli passo come argomento il risultato della fetch
    const data = await handleResponse(response);
    // console.log("data",data)
    // Se il risultato dell'await della chiamata handleResponse non è .ok 
    if (!data) {
      // Restituisco un array vuoto
      return [];
    }
    // Altrimenti itero sulle chiavi di data 
    const tasks = Object.keys(data).map((id) => {
      console.log(id);
      return {
        id,

        ...data[id],
      };
    });
    console.log("tasks", tasks);
    return tasks;
    //   return Object.entries(data).map(([id, value]) => ({
    //   id,
    //   text: value.text,
    //   done: Boolean(value.done),
    // }));
  } catch (err) {
    console.error("ERRORE fecthTasks:" + err);
  }
}

export async function addTask(taskText) {
  try {
    const newTask = { text: taskText, done: false };
    const response = await fetch(TASKS_URL + ".json", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTask),
    });
    return await response.json();
  } catch (err) {
    console.log("Errore:", err);
    return null;
  }
}

export async function doneTask(task) {
  const response = await fetch(TASKS_URL + task.id + ".json", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ done: !task.done }),
  });

  await handleResponse(response);
}