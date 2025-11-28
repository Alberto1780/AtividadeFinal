import { FlatList, View, StyleSheet } from 'react-native'
import { Card, Text } from 'react-native-paper'

export default function AppComBdLocal(){
  const carros = [
    {
      id: 1,
      marca: 'Lamborghini',
      modelo: 'Veneno LP 750-4',
      ano: '2013',
      cor: 'Cinza Metálico',
      imagem: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Geneva_MotorShow_2013_-_Lamborghini_Veneno_1.jpg/1200px-Geneva_MotorShow_2013_-_Lamborghini_Veneno_1.jpg'
    },
    {
      id: 2,
      marca: 'Chevrolet',
      modelo: 'Camaro ZL1',
      ano: '2023',
      cor: 'Preto',
      imagem: 'https://quatrorodas.abril.com.br/wp-content/uploads/2023/10/hennessey-chevrolet-camaro-zl1-exorcist-final-edition.jpg?quality=70&strip=info&resize=1080,565&crop=1'
    },
    {
      id: 3,
      marca: 'Chevrolet',
      modelo: 'Impala',
      ano: '1967',
      cor: 'Preto',
      imagem: 'https://www.disalconsorcio.com.br/blog/wp-content/uploads/2022/05/Chevy-Impala-1967-%E2%80%93-%E2%80%9CSupernatural%E2%80%9D-The-WB-2005.jpg'
    },
    {
      id: 4,
      marca: 'Ferrari',
      modelo: 'Daytona SP3',
      ano: '2024',
      cor: 'Vermelho',
      imagem: 'https://www.topgear.com/sites/default/files/2022/07/1-Ferrari-Daytona-SP3.jpg?w=1784&h=1004'
    },
    {
      id: 5,
      marca: 'Chevrolet',
      modelo: 'Chevette',
      ano: '1970',
      cor: 'Caramelo',
      imagem: 'https://quatrorodas.abril.com.br/wp-content/uploads/2019/11/hr_8387.cr2_-e1574446155118.jpg?quality=70&strip=info&w=1024&crop=1'
    },
    {
      id: 6,
      marca: 'Volkswagen',
      modelo: 'Fusca 1300',
      ano: '1970',
      cor: 'Preto',
      imagem: 'https://ateliedocarro.com.br/wp-content/uploads/2021/07/Fusca-1300-1970-Preto-17-site.jpg'
    }
  ]

  const itemRenderizado = ({item}) => (
    <Card style={styles.card}>
      <Card.Cover source={{uri: item.imagem}}  />

      <View style={{alignItems: 'center'}}>
        <Card.Title title={item.marca} subtitle={item.modelo}/>
        <Card.Content>
          <Text>{item.ano} - {item.cor}</Text>
        </Card.Content>
      </View>
      
    </Card>
  )

  return(
    <View>
      <FlatList 
        data={carros}
        keyExtractor={(item) => item.id}
        renderItem={itemRenderizado}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    allignItems: 'center',
    textAlign: 'center',
    width: '100%'
  },
  card: {
    marginBottom: 12,
    borderRadius: 10,
    elevation: 3,
    width: 375
  }
})



