import { useState } from 'react'
import { StyleSheet, Text, View } from 'react-native';
import Counter from '../counter';

export default function App() {
  const [count, setCount]= useState(0);
  const handleIncrement = () =>{
    setCount(count+1);
  };
  const handleDecrement = () =>{
    setCount(count-1);
  };
  
  return (
    <View style={styles.container}>
      <Counter value={count}
        handleIncrement={handleIncrement}
        handleDecrement={handleDecrement}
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
