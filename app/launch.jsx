import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import Entypo from '@expo/vector-icons/Entypo';
import React from 'react'

const launch = () => {
  return (
    <View className="flex-1 items-center justify-center bg-[#F2F8FF]"> 
        <View className="items-center justify-center">
            <Entypo className="" name="line-graph" size={130} color="#3D6B9F" />
            <Text className="text-[45px] font-bold text-[#2F527A] text-center">
                BizWise
            </Text>
            <Text className="text-[15px] font-bold text-[#4B4544] text-center mt-5 mx-5">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod. 
            </Text>
        </View>

        <View className="items-center justify-center mt-16 gap-5">
            <TouchableOpacity className="bg-[#3D6B9F] px-24 py-5 rounded-[30]">
                <Text className="text-white text-[20px] text-center">Log In</Text>
            </TouchableOpacity>

            <TouchableOpacity className="bg-[#C8DEF6] px-24 py-5 rounded-[30]">
                <Text className="text-[#3D6B9F] text-[20px] text-center">Sign Up</Text>
            </TouchableOpacity>
            <Text className="text-[15px] font-bold text-[#2F527A] text-center underline underline-offset-4">
                Forgot password?
            </Text>
        </View>
    </View>
  )
}

export default launch

const styles = StyleSheet.create({})