import { useState } from 'react'  
import { StyleSheet, Text, View } from 'react-native';
import Counter from './Counter';
import Profile from './Profile';
import { TextInput } from 'react-native';

export default function App() {
  const [count, setCount]= useState(0);
  const handleIncrement = () =>{
    setCount(count+1);
  };
  const handleDecrement = () =>{
    setCount(count-1);
  };

  const [name, setName] = useState("");
  const [passedName, setPassedName] = useState("Anonymous");
  const [passedAge, setPassedAge] = useState(0);

  const handlePassValue = (age) => {
    setPassedName(name.trim() === "" ? "Anonymous" : name);
    setPassedAge(age);
  };
  
  return (
    <View style={styles.container}>
      <Profile
        name={passedName}
        age={passedAge}
      />
      <Counter
        value={count}
        handleIncrement={handleIncrement}
        handleDecrement={handleDecrement}
        handlePassValue={handlePassValue}
      />
      <TextInput
        placeholder="Input Your Name Here!"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
