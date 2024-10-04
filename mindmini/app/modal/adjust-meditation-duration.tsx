import { View, Text } from "react-native";
import React, { useContext } from "react";
import AppGradient from "@/components/AppGradient";
import Modal from "react-native-modal";
import AntDesign from "@expo/vector-icons/AntDesign";
import CustomButton from "@/components/CustomButton";
import { TimerContext } from "@/context/TimerContext";

interface ModalProps {
  isVisible: boolean;
  onClose: () => void;
}

const AdjustMeditationDuration = ({ isVisible, onClose }: ModalProps) => {
  const { setDuration } = useContext(TimerContext);
  const handlePress = (duration: number) => {
    setDuration(duration);
    onClose();
  };
  return (
    <Modal
      isVisible={isVisible}
      style={{ justifyContent: "flex-end", margin: 0 }} // Normal styles
      backdropOpacity={0}
    >
      <View className="h-[80%] w-[90%] self-center rounded-t-2xl overflow-hidden">
        <AppGradient colors={["transparent", "#0a4d4a", "#766e67"]}>
          <View className="absolute top-4 right-4">
            <AntDesign
              name="closecircleo"
              size={28}
              color="white"
              onPress={onClose}
            />
          </View>
          <View className="flex-1 justify-end">
            <Text className="text-center font-bold text-xl text-white mb-6">
              Set Duration
            </Text>
            <View>
              <CustomButton
                title="10 seconds"
                onPress={() => handlePress(10)}
                containerStyles="mb-5"
              />
              <CustomButton
                title="5 minutes"
                onPress={() => handlePress(5 * 60)}
                containerStyles="mb-5"
              />
              <CustomButton
                title="10 minutes"
                onPress={() => handlePress(10 * 60)}
                containerStyles="mb-5"
              />
              <CustomButton
                title="15 minutes"
                onPress={() => handlePress(15 * 60)}
                containerStyles="mb-5"
              />
            </View>
          </View>
        </AppGradient>
      </View>
    </Modal>
  );
};

export default AdjustMeditationDuration;
