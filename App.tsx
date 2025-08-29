import { StatusBar } from 'expo-status-bar';
import { Button, FlatList, Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  return (
    <ScrollView>
    <View style={styles.container}>
        <View style={styles.container}>
          <Text style={styles.heading}>Welcome to Fujoshi Page!</Text>
        </View>

      <Image
        source={
          require('./assets/yaoi.university.png')
        }
        style={styles.image}
      />
    
      

      <Text style={styles.subHeading}>
        Welcome to Yaoi Univesity! The page where you can find all your fujoshi and fudanshi fan needs and recommendations! 
        The picture below is our highest liked horror series! Check it out!
      </Text>

      <Image
        source={{ uri: 'https://i.pinimg.com/1200x/98/4a/e9/984ae99138df60852d86a34dcbc6db28.jpg' }}
        style={{ width: 200, height: 300, marginVertical: 10 }}
      />
      
    

      <Text style={styles.subHeading}>
        Enjoy our top picked recommendations chosen by you! Our users!!
      </Text>
      
      

      <FlatList
        data={[
          '1. The Summer Hikaru Died',
          "2. Scum Villain's Self Saving System",
          '3. Dysfunctional Family Therapy',
          '4. Hikaru Be My Light',
          '5. Sha Po Lang',
          '6. Mignon',
          '7. Lost in the Cloud',
          '8. The Foxhole Court',
          '9. Fangs',
        ]}
        keyExtractor={(item) => item}
        renderItem={({ item }) => <Text style={styles.listItem}>{item}</Text>}
      /> 
      

      {/* Button Section */}
      <TouchableOpacity onPress={() => alert('You clicked the button!')}>
        <Text style={styles.subHeading}>
          Click the button below to see more recommendations!
        </Text>
        <Button 
          title="See More Recommendations" 
          onPress={() => Linking.openURL("https://blwatcher.com/")} 
        />
      </TouchableOpacity>

      <Text style={styles.subHeading}>Thank you for visiting our page! We hope you find what you're looking for!</Text>  
      <Text style={styles.subHeading}>Follow us on our socials!</Text>  

      <StatusBar style="auto" />
    </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  subHeading: {
    fontSize: 16,
    marginVertical: 8,
    textAlign: 'center',
  },
  listItem: {
    fontSize: 14,
    marginVertical: 4,
  },
  image: {
    width: 200,
    height: 200,
    marginVertical: 10,
  },
  button: {
    backgroundColor: '#007BFF',
    padding: 10,
    borderRadius: 5,
    marginVertical: 10,
  },
});
