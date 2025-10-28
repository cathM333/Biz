import "./global.css"
import { Text, View } from "react-native";
import Entypo from '@expo/vector-icons/Entypo';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
 
export default function App() {
    const router = useRouter();

    useEffect(() => {
        const timer = setTimeout(() => {
        router.push('./launch'); // navigate to app/next.js
        }, 5000);

        return () => clearTimeout(timer);
    }, []);

  return (
    <View className="flex-1 items-center justify-center bg-[#779DCA]">
        <View className="items-center justify-center">
            <Entypo className="" name="line-graph" size={130} color="#2F527A" />
            <Text className="text-[45px] font-bold text-white text-center">
                BizWise
            </Text>
        </View>
      
    </View>
  );
}