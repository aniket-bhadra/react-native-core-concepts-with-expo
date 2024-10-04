import { View, Text, ImageBackground, Pressable } from "react-native";
import React, { useContext, useEffect, useState } from "react";
import MEDITATION_IMAGES from "@/constants/meditation-images";
import AppGradient from "@/components/AppGradient";
import { router, useLocalSearchParams } from "expo-router";
import AntDesign from "@expo/vector-icons/AntDesign";
import CustomButton from "@/components/CustomButton";
import { Audio } from "expo-av";
import { MEDITATION_DATA, AUDIO_FILES } from "@/constants/MeditationData";
import AdjustMeditationDuration from "../modal/adjust-meditation-duration";
import { TimerContext } from "@/context/TimerContext";
import LottieView from "lottie-react-native";

let DOM_UNMOUNT: number = 0;

const Meditate = () => {
  const { id } = useLocalSearchParams();
  // const [secondsRemaining, setDuration] = useState<number>(10);
  const { duration: secondsRemaining, setDuration } = useContext(TimerContext);
  const [isMeditating, setIsMeditating] = useState<boolean>(false);
  const [audioSound, setAudioSound] = useState<Audio.Sound>();
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);

  useEffect(() => {
    let timerId: NodeJS.Timeout;

    if (!isMeditating) return;
    if (!audioSound) return;
    if (secondsRemaining === 0) {
      audioSound?.pauseAsync();
      setIsPlayingAudio(false);
      setIsMeditating(false);
      return;
    }

    timerId = setTimeout(() => {
      setDuration((prevState) => prevState - 1);
    }, 1000);
    return () => {
      clearTimeout(timerId);
    };
  }, [secondsRemaining, isMeditating, audioSound]);

  useEffect(() => {
    DOM_UNMOUNT = 0;
    return () => {
      DOM_UNMOUNT++;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (DOM_UNMOUNT === 0) return;
      setDuration(10);
      audioSound?.unloadAsync();
    };
  }, [audioSound]);
  const toggleMeditationSessionStatus = async () => {
    if (secondsRemaining === 0) setDuration(10);
    setIsMeditating((prevState) => !prevState);

    await toggleSound();
  };
  const toggleSound = async () => {
    const sound = audioSound ? audioSound : await initializeSound();

    const status = await sound?.getStatusAsync();

    if (status?.isLoaded && !isPlayingAudio) {
      console.log("playing!!");
      await sound.playAsync();
      setIsPlayingAudio(true);
    } else {
      await sound.pauseAsync();
      setIsPlayingAudio(false);
    }
  };

  const handleAdjustDuration = () => {
    if (isMeditating) toggleMeditationSessionStatus();

    setIsModalVisible(true);
  };
  const initializeSound = async () => {
    const audioFileName = MEDITATION_DATA[Number(id) - 1].audio;

    const { sound } = await Audio.Sound.createAsync(AUDIO_FILES[audioFileName]);

    setAudioSound(sound);
    return sound;
  };

  //format the time left to ensure two digits are displayed
  const formattedTimeMinutes = String(
    Math.floor(secondsRemaining / 60)
  ).padStart(2, "0");
  const formattedTimeSeconds = String(
    Math.floor(secondsRemaining % 60)
  ).padStart(2, "0");
  return (
    <View className="flex-1">
      <ImageBackground
        source={MEDITATION_IMAGES[Number(id) - 1]}
        resizeMode="cover"
        className="flex-1"
      >
        <AppGradient colors={["transparent", "rgba(0,0,0,0.8)"]}>
          <Pressable
            onPress={() => router.back()}
            className="absolute top-16 left-7 z-10"
          >
            <AntDesign name="leftcircleo" size={50} color="white" />
          </Pressable>

          <View className="flex-1 justify-center">
            {isMeditating && !audioSound ? (
              <View className="h-[280px] aspect-square mx-auto">
                <LottieView
                  source={require("../../assets/Animation - 1728074421194 (1).json")}
                  autoPlay
                  loop
                  style={{ flex: 1 }}
                />
              </View>
            ) : (
              <View className="mx-auto bg-neutral-200 rounded-full w-44 h-44 justify-center items-center">
                <Text className="text-4xl text-blue-800 font-rmono">
                  {formattedTimeMinutes}:{formattedTimeSeconds}
                </Text>
              </View>
            )}
          </View>
          <View className="mb-5">
            <CustomButton
              title="Adjust duration"
              onPress={handleAdjustDuration}
            />
            <CustomButton
              title={isMeditating ? "Stop" : "Start Meditation"}
              onPress={toggleMeditationSessionStatus}
              containerStyles="mt-4"
            />
          </View>
        </AppGradient>
        <AdjustMeditationDuration
          isVisible={isModalVisible}
          onClose={() => setIsModalVisible(false)}
        />
      </ImageBackground>
    </View>
  );
};

export default Meditate;
