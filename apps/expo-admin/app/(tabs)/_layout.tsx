import { Tabs } from "expo-router";
import { Feather } from '@expo/vector-icons'

export default function TabsLayout() {
    return (
        <Tabs>
            <Tabs.Screen name="index" options={{ title: 'Products', tabBarIcon: ({color}) => <Feather name="archive" size={20} color={color} />}} />
        </Tabs>
    );
}