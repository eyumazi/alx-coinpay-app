// app/screens/SplashScreen.tsx
import { View, Image, Text } from "react-native";
import { useEffect } from "react";
import { useRouter } from "expo-router";

export default function SplashScreen() {
  const router = useRouter();
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/homepage"); // Change to your homepage route
    }, 3000);
    return () => clearTimeout(timer);
  }, [router]);
  return (
    <View className="flex-1 items-center justify-center bg-blue-800">
      <Image
        source={require("@/assets/images/onboarding/onboarding0.png")}
        style={{ width: 128, height: 128 }}
      />
      <Text className="text-white text-xl mt-4 font-bold">CoinPay</Text>
    </View>
  );
}
