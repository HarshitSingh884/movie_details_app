import { Stack } from "expo-router";
import "../global.css";

export default function RootLayout() {
  return <>
    {/* <StatusBar hidden={true} /> */}
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="movies/[id]"
        options={{ headerShown: false }}
      />
    </Stack>

  </>


  // <SafeAreaProvider>
  //   <SafeAreaView style={{ flex: 1,backgroundColor: '#000'  }} edges={['top']}>
  //     <Stack>
  //       <Stack.Screen
  //         name="(tabs)"
  //         options={{ headerShown: false }}
  //       />

  //       <Stack.Screen
  //         name="movie/[id]"
  //         options={{ headerShown: false }}
  //       />
  //     </Stack>
  //   </SafeAreaView>
  // </SafeAreaProvider>

}
