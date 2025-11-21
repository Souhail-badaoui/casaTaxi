import { Stack } from "expo-router";

export default function Layout(){
    return (
       <Stack screenOptions={{headerShown:false}}>
            <Stack.Screen name = "index" />
            <Stack.Screen name = "home" />
            <Stack.Screen name="page2"/>
            <Stack.Screen name="driver"/>
            <Stack.Screen name="reservation" options={{
     headerShown: false,
     presentation: "formSheet",
     sheetAllowedDetents: [0.54],
     sheetExpandsWhenScrolledToEdge:true,
    
    }}
    />
        </Stack>
    )
}