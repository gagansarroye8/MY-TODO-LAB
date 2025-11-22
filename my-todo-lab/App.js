import React, { useState } from "react";
import { SafeAreaView, StyleSheet, View, Text } from "react-native";
import ToDoList from "./ToDoList";
import ToDoForm from "./ToDoForm";

export default function App() {
  // The shared state (Lifting State Up)
  const [tasks, setTasks] = useState(["Do laundry", "Go to gym", "Walk dog"]);

  // Function to add a new task
  const addTask = (taskText) => {
    // Optional: Prevent duplicates
    if (tasks.includes(taskText)) {
      alert("Task already exists!");
      return;
    }

    setTasks([...tasks, taskText]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>My ToDo App</Text>
      </View>

      <ToDoList tasks={tasks} />
      <ToDoForm addTask={addTask} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 50, // Avoid status bar
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  headerText: {
    fontSize: 24,
    fontWeight: "bold",
  },
});
