import { StyleSheet } from "react-native";
import TextButton from "./TextButton";

export default function PercentageButton(props) {

  return (
    <TextButton
      title={props.percentage + "%"} 
      buttonStyle={{
        backgroundColor: '#47e5b5ff',
        bordercolor: 'red',
      }}
      onTab={() => props.onTab()}

      />
  );
}