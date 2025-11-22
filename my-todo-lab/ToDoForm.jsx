import React, { useState } from 'react';
import { StyleSheet, View, TextInput, Button } from 'react-native';

function ToDoForm({ addTask }) {
  const [taskText, setTaskText] = useState('');

  const handlePress = () => {
    // Only add if not empty
    if (taskText.trim().length > 0) {
      addTask(taskText);
      setTaskText(''); // Clear input after adding
    }
  };

  return (
    <View style={styles.form}>
      <TextInput
        style={styles.input}
        placeholder="Add a new task..."
        onChangeText={(text) => setTaskText(text)}
        value={taskText}
      />
      <Button title="Add Task" onPress={handlePress} />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 10,
    paddingVertical: 10, // Taller input for better touch area
    marginRight: 10,
    borderRadius: 5,
  },
});

export default ToDoForm;