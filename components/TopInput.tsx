import { Button, TextInput,View, StyleSheet } from 'react-native';

interface inputProps {
    input: string;
    placeholder: string;
    setInput: (text: string) => void;
    addItem: ()=> void;
}


export const TopInput = ({input, placeholder,  setInput, addItem}: inputProps) => (
 <View style = {styles.inputRow}>
<TextInput
style={styles.input}
value={input}
onChangeText={setInput}
placeholder={placeholder}
/>
<Button title="Add" onPress={() => {
    addItem();
  }}
 />
</View>
)

const styles = StyleSheet.create({

inputRow: {
flexDirection: 'row',
marginBottom: 16,
},
input: {
flex: 1,
borderWidth: 1,
borderColor: '#ccc',
borderRadius: 4,
padding: 8,
marginRight: 8,
},
});
