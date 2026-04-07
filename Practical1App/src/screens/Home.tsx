import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const Home = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <View style={styles.headerSection}>
        <Text style={styles.welcomeText}>Welcome,</Text>
        <Text style={styles.nameText}>I'm Sonam Choki</Text>
        <View style={styles.badgeContainer}>
          <Text style={styles.badgeText}>2nd Year Software Engineering</Text>
        </View>
      </View>

      <View style={styles.descriptionSection}>
        <Text style={styles.description}>
          This app demonstrates multi-screen navigation in React Native.
        </Text>
      </View>

      <View style={styles.buttonSection}>
        <TouchableOpacity 
          style={styles.button}
          onPress={() => navigation.navigate('About')} 
        >
          <Text style={styles.buttonText}>Learn More About Me →</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,                    
    backgroundColor: '#f0f4f8', 
    padding: 20,               
  },
  
  headerSection: {
    marginTop: 60,              
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 24,
    color: '#666',
    marginBottom: 5,
  },
  nameText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  badgeContainer: {
    backgroundColor: '#00CED1', 
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,           
    alignSelf: 'flex-start',   
  },
  badgeText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  
  divider: {
    height: 2,
    backgroundColor: '#00CED1', 
    marginVertical: 20,
    width: 50,                  
    alignSelf: 'center',        
  },

  descriptionSection: {
    marginVertical: 20,
  },
  description: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,             
    textAlign: 'center',
  },
  
  buttonSection: {
    marginTop: 30,
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#00CED1', 
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 25,           
    elevation: 3,               
    shadowColor: '#000',        
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default Home;