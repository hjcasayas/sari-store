import { Text, StyleSheet, View } from "react-native";

export default function ProductsScreen() {
    return <View style={styles.screenContainer}>
        <View style={styles.listContainer}>
            <Text>list-goes-here</Text>
        </View>
        <View style={styles.buttonContainer}>
            <Text>button-goes-here</Text>
        </View>
    </View>
}

const styles = StyleSheet.create({
    screenContainer: {
        padding: 16,
        flex: 1,
    },
    listContainer: {
        flex: 1,
    },
    buttonContainer: {}
})