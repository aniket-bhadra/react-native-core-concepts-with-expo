## Expo provdies OTA:

Over-the-air (OTA) updates in mobile apps work in a similar way to how websites update automatically.

1. **Websites**:

   - When you update a website (by modifying its code, content, or design), those changes are immediately reflected for all users.
   - Users don't need to do anything special—the next time they visit the website, they see the updated version.

2. **Mobile Apps with OTA Updates**:
   - When you use OTA updates in a mobile app (such as an app built with Expo), it allows you to deliver updates without requiring users to manually download a new version from an app store.
   - Here's how it works:
     - You make changes or improvements to your app (fixing bugs, adding features, etc.).
     - You create a new build and publish it using Expo.
     - Users who already have your app installed receive a notification about the update.
     - The updated version is automatically downloaded and applied the next time they open the app.
   - Just like websites, users don't need to take any action—the app updates seamlessly.

For major changes (like changing native modules or dependencies), you may still need to submit a new version to the app store. But for smaller updates, OTA updates are a great way to keep your app current!

in react-native instead of rendering HTML elements,we will renders native mobile components.

<Text> is like <p>
<View> create a container or box that holds other components
-uses flexbox layout by default

instead of buttons here <TouchableOpacity>

interactive element that fades in opacity when pressed.

<ActivityIndicator>
it is used for showing a spinner or loading indicator in your app.

<Flatlist>
used for rendering a long list of items that need to be scrolled efficiently.

FlatList vs map

for larger lists with smooth scrooling--use FlatList

for smaller lists map function will do the job

<ScrollView>

like an magic box that can hold multiple components & views, providing a scrolling container for them.

like
overflow:scroll in HTML

<SafeAreaView>
it provides a safe zone to render your app's content witout being convered by the device's hardware features like the notch,home indicator, or status bar.

### installtion

goto--
https://docs.expo.dev/router/installation/

then run-- npx create-expo-app@latest
start-- npx expo start --clear

app dir-- contain main page/screen coponents
assets dir-- cotain static assets
components dir--contain reusable react native components
hooks dir-- contain react-native hooks

//basic styntax---with styles

import { StyleSheet, View, Text } from "react-native";

export default function HomeScreen() {
return (
<View style={styles.container}>
<Text>hello react native</Text>
</View>
);
}

const styles = StyleSheet.create({
container: {
flex: 1,
justifyContent: "center",
alignItems: "center",
},
});

//while using classname, get rid of that red line
create app.d.ts in the root of your project file and paste this--
/// <reference types="nativewind/types" />;


//with nativewind--
export default function HomeScreen() {
  return (
    <View className="flex-1 justify-center items-center">
      <Text>hello react native</Text>
    </View>
  );
}

### _layout.tsx file
naming convention is imp here
can add _layout.tsx within any folder which existed in app/ & root of app folder
we can put shared elementes that will be displayed/persised between page transitions.
<Slot />--children for that specific route,
