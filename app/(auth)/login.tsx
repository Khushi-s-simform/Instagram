import { View, Text, Button } from 'react-native'
import React from 'react'
import { router } from 'expo-router'


const login = () => {
  return (
    <View>
          <Text>login</Text>
          <Button title='Log in' onPress={() => router.replace('/tabs/Home')}/>
    </View>
  )
}

export default login