





# React Native Notes

## Table of Contents

1. [Expo OTA Updates](#expo-ota-updates)
2. [React Native Core Components](#react-native-core-components)
3. [Installation](#installation)
4. [Basic Syntax with Styles](#basic-syntax-with-styles)
5. [NativeWind](#nativewind)
6. [\_layout.tsx File](#_layouttsx-file)
   - [Summary: Next.js vs React Native Layouts](#summary-nextjs-vs-react-native-layouts)
7. [FlatList](#flatlist)
   - [FlatList vs map](#flatlist-vs-map)
   - [Last Item Behavior and ListFooterComponent](#last-item-behavior-and-listfootercomponent)
8. [Slot vs Stack](#slot-vs-stack)
   - [How Tabs and Stack Work Together](#how-tabs-and-stack-work-together)
   - [When Using Slot in Tabs Layout](#when-using-slot-in-tabs-layout)
   - [Route Groups and Automatic Screen Addition](#route-groups-and-automatic-screen-addition)
9. [Navigation Summary](#navigation-summary)
   - [Slot](#slot)
   - [Stack](#stack)
   - [Tabs](#tabs)
   - [Route Groups](#route-groups)
   - [Tabs with Stack and Slot](#tabs-with-stack-and-slot)
10. [React Native Internal Working](#react-native-internal-working)
11. [Link Component](#link-component)
12. [Nesting Layouts](#nesting-layouts)
13. [Tabs.Screen](#tabsscreen)
14. [Dynamic Routes](#dynamic-routes)
15. [Implicit Tabs](#implicit-tabs)
16. [Splash Screen](#splash-screen)
17. [require() vs import](#require-vs-import)
18. [Handling Audio](#handling-audio)
19. [useEffect Without Timer or Cleanup](#useeffect-without-timer-or-cleanup)

---

## Expo OTA Updates

Over-the-air (OTA) updates in mobile apps work similarly to how websites update automatically.

**Websites:**

- When you update a website (by modifying its code, content, or design), those changes are immediately reflected for all users.
- Users don't need to do anything special — the next time they visit the website, they see the updated version.

**Mobile Apps with OTA Updates:**

- When you use OTA updates in a mobile app (such as an app built with Expo), it allows you to deliver updates without requiring users to manually download a new version from an app store.
- How it works:
  1. You make changes or improvements to your app (fixing bugs, adding features, etc.).
  2. You create a new build and publish it using Expo.
  3. Users who already have your app installed receive the update automatically.
  4. The updated version is downloaded and applied the next time they open the app.
- Just like websites, users don't need to take any action — the app updates seamlessly.

> For major changes (like changing native modules or dependencies), you may still need to submit a new version to the app store. But for smaller updates, OTA updates are a great way to keep your app current.

---

## React Native Core Components

In React Native, instead of rendering HTML elements, we render native mobile components.

- `<Text>` — like `<p>` in HTML
- `<View>` — creates a container or box that holds other components. Uses flexbox layout by default.
- `<TouchableOpacity>` — instead of `<button>`. An interactive element that fades in opacity when pressed.
- `<ActivityIndicator>` — used for showing a spinner or loading indicator in your app.
- `<FlatList>` — used for rendering a long list of items (vertically or horizontally) that need to be scrolled efficiently.
- `<ScrollView>` — like a magic box that can hold multiple components and views, providing a scrolling container for them. Similar to `overflow: scroll` in HTML.
- `<SafeAreaView>` — provides a safe zone to render your app's content without being covered by the device's hardware features like the notch, home indicator, or status bar.

---

## Installation

Go to: [https://docs.expo.dev/router/installation/](https://docs.expo.dev/router/installation/)

```bash
# Create a new Expo app
npx create-expo-app@latest

# Start the app
npx expo start --clear
```

**Project structure:**

- `app/` — contains main page/screen components
- `assets/` — contains static assets
- `components/` — contains reusable React Native components
- `hooks/` — contains React Native hooks

---

## Basic Syntax with Styles

```tsx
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
```

> While using className, to get rid of the red line, create `app.d.ts` in the root of your project and paste this:
>
> ```ts
> /// <reference types="nativewind/types" />;
> ```

---

## NativeWind

```tsx
export default function HomeScreen() {
  return (
    <View className="flex-1 justify-center items-center">
      <Text>hello react native</Text>
    </View>
  );
}
```

---

## \_layout.tsx File

- The naming convention is important here.
- You can add `_layout.tsx` within any folder inside `app/` and at the root of the `app/` folder.
- You can put shared elements that will be displayed/persisted between page transitions.
- `<Slot />` represents the children for that specific route.

**In Next.js**, the `layout.js` file in the root folder is responsible for rendering all routes. If you delete this file, the app crashes because Next.js doesn't come with a default layout — it relies entirely on `layout.js` for everything.

**In React Native with expo-router**, a default minimal layout is provided. If you delete `_layout.tsx`, the app doesn't crash. Instead, it falls back to this basic layout, which doesn't handle complex things like the status bar notch well. This fallback layout is very simple and used only when you don't provide a custom layout.

When you create `_layout.tsx` in the root of your `app/` folder, you take control from that default layout. Now, your `_layout.tsx` will manage how all routes are displayed. Inside `_layout.tsx`, the `<Slot />` component represents the child routes, so whatever you add (like `<Text>Hello</Text>`) will appear on every route.

If you create another `_layout.tsx` in a subfolder, it will override the root layout for just that folder and its routes, giving you more control over the design and layout for specific sections.

**In React Native with expo-router**, even if you don't include `<Slot />` in `_layout.tsx`, the child components (or routes) are still displayed because expo-router automatically renders the child routes as part of the navigation structure. It doesn't strictly rely on `<Slot />` to render child routes, though `<Slot />` gives you more explicit control over where the content is rendered.

**In Next.js**, if you don't explicitly include `{children}` in `layout.js`, the child components (or pages) will not be rendered. This is because `{children}` acts as a placeholder for nested components and must be explicitly defined in the layout.

### Summary: Next.js vs React Native Layouts

The key difference between Next.js and React Native with expo-router is how they handle layouts. In Next.js, if you delete `layout.js`, the app will crash because there is no fallback layout. In React Native, deleting `_layout.tsx` won't break the app — the system provides a default layout, allowing the app to continue running.

In React Native, when you create a new `_layout.tsx` in a subfolder, it extends the root layout rather than fully replacing it. Anything outside the `<Slot />` in the root layout (like `<Text>Hello</Text>`) will still appear in every subfolder's layout because the subfolder only extends the root layout.

In contrast, in Next.js, creating a `layout.js` in a subfolder replaces the root layout entirely for that folder's routes. This means components like `<p>Hello</p>` or `<Navbar />` in the root layout will no longer appear in routes where a subfolder has its own `layout.js`. However, if a subfolder doesn't have its own `layout.js`, the root layout will still be used, and components from the root layout will be displayed in all routes.

In both React Native and Next.js, high-level providers (like `SafeAreaProvider` in React Native or context providers in Next.js) are inherited by subfolders unless explicitly removed or replaced. Even if the subfolder has its own `layout.js`, you don't need to re-add high-level providers in the subfolder's layout — they are automatically inherited unless you override them. This ensures that context values from the root layout are available in subfolder routes unless a new provider is added in that subfolder to replace them.

High-level providers are components that wrap a large part of the component tree and allow data sharing, such as global state or safe area adjustments. In the end, they are simply components themselves that manage shared data across multiple parts of the app.

---

## FlatList

### FlatList vs map

- For larger lists with smooth scrolling — use `FlatList`.
- For smaller lists — the `map` function will do the job.

### Last Item Behavior and ListFooterComponent

- **Scrollable Items**: `FlatList` lets users scroll through items that exceed the screen height.
- **Middle Items**: If a middle item is cut off, `FlatList` allows scrolling up or down to view hidden items.
- **Last Item Behavior**: If the last item is cut off, `FlatList` does not automatically add space to ensure visibility. In web development, browsers adjust the scrollbar automatically to show the last item, but in apps, you have to manage this manually.
- **ListFooterComponent**: By adding `ListFooterComponent={<View style={{ height: 80 }} />}`, you create an empty space of 80 pixels at the end of the list. This increases the scrollable area, allowing you to scroll to see the last item.

**Conclusion:** The added footer space allows the scrollbar to accommodate the last item, ensuring it's visible when scrolling.

---

## Slot vs Stack

In React Native with expo-router, there are two ways to define navigation: **Slot** and **Stack**. Both render content based on the active route, but the key difference is how they handle persistent UI during screen transitions.

**Slot:**

- Replaces the entire content of the screen when navigating between routes.
- Doesn't persist any UI across screen transitions unless manually configured. Elements like headers or navigation bars won't persist between screen transitions.
- Ideal for single-screen rendering and should not be used when you need persistent UI elements like headers across different screens.
- If `<Slot />` is not explicitly defined in your layout, React Native implicitly adds it at the end of your component.

**Stack:**

- Renders content based on the active route but only replaces part of the UI during transitions.
- Headers, navigation bars, or other UI elements can persist across screens. This is controlled by the `options` object you pass in `Stack.Screen`.
- Stack allows for more complex transitions while keeping parts of the UI (like headers or tabs) consistent across screens. The screen content changes, but the persistent elements do not.
- Keeps track of the navigation state. This means when you navigate to a new screen (like from "Home" to "Technique"), the header can persist, and users can go back to the previous screen without losing the previous state.

**How Stack determines persistence:**

- **Options**: Whatever you pass in the `options` object (such as headers, titles, etc.) will persist.
- **Tabs**: The tab bar persists because it's defined in a layout file like `_layout.tsx`, outside the stack. It stays visible across screens under the same route group.

### How Tabs and Stack Work Together

When you use Stack in a project with Tabs:

- The **tab bar** persists globally across all screens because it's part of the layout (defined in `_layout.tsx`).
- Inside each tab, Stack manages the screen transitions (e.g., Meditate Home → Techniques). The tab bar remains visible during transitions, but only the screen content changes.
- **Slot** can also render the tab bar in every screen if it's inside `_layout.tsx` because everything in `_layout.tsx` is shared across all screens within that folder, even though Slot itself doesn't manage persistent UI. However, Slot should not be used here because it will replace everything, including important navigation elements like headers.

### When Using Slot in Tabs Layout

In a `tabs` folder with a `_layout.tsx` file:

- Ideally, you should explicitly add `<Slot />` to control where child screens are rendered. Even if you don't add it, React Native will implicitly add the `<Slot />` at the end of the component.
- If you use **Stack**, you don't need to add anything in `_layout.tsx` for handling transitions. Stack will automatically manage which route is active and what part of the UI is rendered or persisted.

### Route Groups and Automatic Screen Addition

**Route Groups:**

- When you use a route group (like a folder called `(tabs)`), all screens inside that folder are automatically added to the navigation. This eliminates the need to manually define every screen inside that group in the Stack configuration.
- If you don't use a route group, you must manually add each screen to the Stack.

**Adding Screens:**

- In a Stack, you normally need to define each screen's path (e.g., `product/headphone`), but route groups simplify this by automatically adding all screens in a folder.

---

## Navigation Summary

### Slot

- Replaces the entire screen's content.
- Doesn't keep any navigation states or persist shared UI components.
- Good for single-screen rendering.

### Stack

- Keeps parts of the UI (like headers or tab bars) persistent between screens.
- Uses the `options` object in `Stack.Screen` to configure persistent elements.
- A **Stack** is a container that holds multiple screens. You define the possible screens in the stack, and the active route controls which screen is displayed. The order of screens defined in a stack doesn't affect which screen is shown — this is determined by the active route.

### Tabs

- The tab bar persists globally across all screens because it is usually defined in `_layout.tsx`. This is why, whether you use Slot or Stack, the tabs are still displayed. The tab bar is defined outside of the individual component code in the layout file.

### Route Groups

- Route groups simplify navigation by automatically adding all screens in a folder to the stack.
- Without route groups, each screen must be manually defined in the stack configuration as `folder/filename`. You can't just write the folder name alone.
- While using **Slot**, it's ideal to explicitly include `<Slot />` inside `_layout.tsx` for better readability. However, if you don't add it, React Native will implicitly place `<Slot />` at the end of the layout by default.
- When using **Stack**, there's no need to include `<Slot />` in `_layout.tsx`, as Stack automatically handles screen transitions based on the active route. Stack doesn't require manual content placement in `_layout.tsx` since it manages navigation state internally.

### Tabs with Stack and Slot

Ideally, when using Tabs, it's best to pair it with a Stack because Stack manages the navigation state, while Slot simply replaces the entire content. If you use Slot, it should only be placed inside the Tabs component so that Tabs can handle both the tab bar and the content internally. Changing the Slot position won't affect the UI because Tabs already manages the UI internally.

If you use Tabs and `Tabs.Screen` components, Tabs will manage the UI internally whether you're using Stack or Slot. Tabs handles the tab bar and screen transitions internally. When using Stack, you typically don't provide anything in `_layout.tsx`, whereas with Slot, you explicitly place it in the layout file. However, in both cases, Tabs still manages the UI, ensuring the tab bar and screen navigation are functional.

**General notes:**

- Next.js has strict file-based routing, meaning pages depend on their file location in the folder structure. In React Native, navigation is more flexible because you can define screens manually, not strictly based on file location.

---

## React Native Internal Working

React Native simplifies mobile development by managing internal behaviors like layout and navigation, which limits developer control compared to web development. Unlike web development, where developers have more granular control over every aspect of the app, React Native abstracts away some of that complexity. This internal handling optimizes performance but can be restrictive for developers used to full control in web environments.

---

## Link Component

```tsx
<Link href={`/affirmation/${item.id}`} asChild>
  <ComplexComponentStructure />
</Link>
```

If `Link` is wrapping a complex component structure/tree, then `asChild` should be included. If it's only wrapping plain text, `asChild` is not needed:

```tsx
<Link href={`/affirmation/${item.id}`}>affirmation</Link>
```

---

## Nesting Layouts

- Content from the root `app/_layout.tsx` will appear across all nested screens (e.g., affirmations).
- Content from `tabs/_layout.tsx` will also appear within all screens inside the `tabs/` folder.
- Content in `affirmations/_layout.tsx` will only show in the affirmations screens.

So if you put `<Text>Hello app</Text>` in the root layout and `<Text>Hello tabs</Text>` in the tabs layout, both will show in the affirmations screen along with anything from `affirmations/_layout.tsx`.

---

## Tabs.Screen

Ideally, in the `Tabs.Screen` `name` attribute, the full folder/file structure should be provided. However, if a folder has a `_layout.tsx` that uses Stack to manage its screens, then just specifying the folder name will work. Even if the `affirmations` folder has multiple screens, putting only the folder name will display each screen separately in the tabs. But if there is no `_layout.tsx` for that folder, you need to provide the full screen path for each screen in the `Tabs.Screen` from the parent `_layout.tsx` where the tabs are defined.

---

## Dynamic Routes

You don't need to manually add a dynamic route like `[UserId].tsx` to the Stack. It gets included automatically by the routing system.

---

## Implicit Tabs

When using a Stack, the `name` attribute should include the folder or file name for each screen. However, if there's a route group (like `(tabs)`), simply adding the folder name in the `name` attribute automatically includes all the files inside that folder.

If a folder's `_layout.tsx` file uses Tabs and `Tabs.Screen` to display tabs, then any component file you create inside that folder will automatically be added as a tab by React Native. Even if you create a subfolder within that folder, any component files in that subfolder will also be added as tabs automatically. However, if the subfolder contains its own `_layout.tsx` file using a Stack, only one component will be added as a tab automatically. Other components won't be added unless you explicitly define new tabs for them.

---

## Splash Screen

1. By default, the splash screen auto-hides after a set duration.
2. Using `SplashScreen.preventAutoHideAsync()` stops it from hiding automatically.
3. Then, when you're ready (after loading resources, etc.), you call `SplashScreen.hideAsync()` to manually hide the splash screen.

---

## require() vs import

In React Native:

- Use `require()` for audio, video, fonts, and other assets whose paths might need to be dynamically loaded at runtime.
- Images can be imported normally using `import`.

---

## Handling Audio

The code with `Audio.Sound.createAsync` only **loads** the audio and creates a `sound` object with methods like `playAsync`. It **does not play** the audio — to do that, you need to call `sound.playAsync()`.

---

## useEffect Without Timer or Cleanup

**How the countdown works without an explicit cleanup:**

- **10 becomes 9**: Since `secondsRemaining` changes, the `useEffect` callback runs again because it re-runs whenever a dependency (`secondsRemaining` or `isMeditating`) changes.

- **Button Press (`isMeditating` becomes `false`)**: If you press the button at this moment, `isMeditating` becomes `false`. This triggers a new execution of `useEffect` since `isMeditating` changed. Because `isMeditating` is now `false`, the `return` statement is hit, preventing any new `setTimeout` from being registered.

- **setTimeout for 9 to 8 still fires**: The `setTimeout` for `secondsRemaining` going from 9 to 8 was already scheduled before `isMeditating` became `false`. So that `setTimeout` will still reduce `secondsRemaining` to 8.

- **No new timer for 8 to 7**: When `secondsRemaining` becomes 8, `useEffect` will run again because of the state change. However, because `isMeditating` is still `false`, the `return` statement is hit again, preventing a new `setTimeout` from being created.

## AsyncStorage (Saving Data on the Device)

`AsyncStorage` is React Native's simple way to save small bits of data on the user's phone, like `localStorage` on the web. The data stays even after the app is closed.

**Install:**

```bash
npx expo install @react-native-async-storage/async-storage
```

**Usage:**

```tsx
import AsyncStorage from "@react-native-async-storage/async-storage";

// Save
await AsyncStorage.setItem("username", "Rahul");

// Read
const name = await AsyncStorage.getItem("username");

// Delete
await AsyncStorage.removeItem("username");
```

**Important points:**

- Everything is **async**, so always use `await` (or `.then`).
- It only stores **strings**. For objects or arrays, convert them first:

```tsx
await AsyncStorage.setItem("user", JSON.stringify({ name: "Rahul" }));
const user = JSON.parse(await AsyncStorage.getItem("user"));
```

- Use it for small data only (settings, theme, login token, saved preferences). It is not meant for large data or a real database.