import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../screens/Home';
import About from '../screens/About';

const Stack = createNativeStackNavigator();

const StackNavigation: React.FC = () => {
  return (
   
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#00CED1',  
          },
          headerTintColor: '#ffffff',    
          headerTitleStyle: {
            fontWeight: 'bold',           
          },
        }}
      >
        
        <Stack.Screen 
          name="Home" 
          component={Home}
          options={{
            title: 'My Portfolio',  
          }}
        />
        
        <Stack.Screen 
          name="About" 
          component={About}
          options={{
            title: 'About Me',  
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default StackNavigation;