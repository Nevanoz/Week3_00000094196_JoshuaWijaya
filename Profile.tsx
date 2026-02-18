import { Text, View } from "react-native";

interface ProfileProps {
  name: string;
  age: number;
}

const Profile = ({ name, age }: ProfileProps) => {
  return (
    <View style={{ marginTop: 20 }}>
      <Text>
        Halo nama ku, {name}!{"\n"}
        Umur ku, {age} years old.
      </Text>
    </View>
  );
};

export default Profile;
