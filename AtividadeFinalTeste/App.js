import { useEffect, useState } from 'react'
import { FlatList, View, StyleSheet } from 'react-native'
import axios from 'axios'
import { ActivityIndicator, Card, Text } from 'react-native-paper'

export default function App(){
  const [carros, setCarros] = useState([])
  const [loading, setLoading] = useState(true)

  const API_URL = 'https://67f51ca7913986b16fa349ce.mockapi.io/meditime/api/v1/produto'

  useEffect(() => {
    axios.get(API_URL)
      .then(response => {
        setCarros(response.data)
      })
      .catch(error => {
        console.log('Erro ao buscar os produtos', error)
      })
      .finally(() => {
        setLoading(false)
      })
  })

  const renderItem = ({item}) => (
    <Card style={styles.card}>
      <Card.Cover source={{uri: item.imagem}}  />
      <Card.Title title={item.marca} subtitle={item.modelo}/>
      <Card.Content>
        <Text style={styles.ano}>{item.ano}</Text>
      </Card.Content>
      <Card.Content>
        <Text style={styles.cor}>{item.cor}</Text>
      </Card.Content>
    </Card>
  )

  return(
    <View style={styles.container}>
      { loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList 
          data={carros}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
        />
      )}

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5'
  },
  card: {
    marginBottom: 12,
    borderRadius: 10,
    elevation: 3
  },
  preco: {
    marginTop: 8,
    fontWeight: 'bold'
  }
})



