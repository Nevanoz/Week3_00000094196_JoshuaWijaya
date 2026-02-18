import { Button, Text, View} from "react-native";

interface iCounter{
    handleIncrement: () => void;
    handleDecrement: () => void;
    handlePassValue: (age: number) => void;
    value: number;
}

const Counter  = ({
    handleIncrement,
    handleDecrement,
    handlePassValue,
    value
}: iCounter) => {
    return <View>
        <Text>{value}</Text>
        <Button title="Increment" onPress={handleIncrement}/>
        <Button title="Decrement" onPress={handleDecrement}/>
        <Button title="Pass Value" onPress={() => handlePassValue(value)}/>
    </View>
};

export default Counter;