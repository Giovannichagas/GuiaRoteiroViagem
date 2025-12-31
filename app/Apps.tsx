import { MaterialIcons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import { Platform, Pressable, ScrollView, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native';

const statusBarHeigt = StatusBar.currentHeight

export default function Apps() {
    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" translucent={true} backgroundColor="#f1f1f1"/>
            <Text style = {styles.heading}>Roteiros de Viagem</Text>

            <View style = {styles.form}>
                <Text style = {styles.label}>Cidade de Destino</Text>
                <TextInput
                    placeholder="Ex: Florianópolis, SC"
                    style={styles.input}
                />
                <Text style = {styles.label}>Tempo de estadia: <Text style={styles.days}> 10 </Text> dias </Text>
                <Slider
                    minimumValue={1}
                    maximumValue={7}
                    minimumTrackTintColor="#009698"
                    maximumTrackTintColor="#000000"
                    
                />
                
            </View>
            <Pressable style={styles.button}>
                <Text style={styles.buttonText}>Gerar Roteiro</Text>
                <MaterialIcons name="travel-explore" size={24} color="#fff" />
            </Pressable>

            <ScrollView style= {styles.containerScroll}>
                <View style = {styles.content}>
                    <Text style={styles.title}>Roteiro</Text>
                    <Text >Roteiro da viagem,
                        Roteiro da viagem,
                        Roteiro da viagem,Roteiro da viagem,
                        Roteiro da viagemRoteiro da viagem,
                        Roteiro da viagem</Text>
                    
                </View>
            </ScrollView>


        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f1f1f1',
        alignItems: 'center',
        paddingTop: 20,
    },
    heading:{
        fontSize: 24,
        fontWeight: 'bold',
        paddingTop: Platform.OS === 'android' ? statusBarHeigt : 54
    },
    form:{
        backgroundColor: '#fff',
        width: '90%',
        borderRadius: 8,
        padding: 16,
        marginTop: 16,
        marginBottom: 8
    },
    label:{
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8
    },
    input:{
        height: 40,
        borderColor: '#94a3b8',
        borderWidth: 1,
        borderRadius: 4,
        padding: 8,
        fontSize: 16,
        marginBottom: 16
    },
    days:{
        backgroundColor: "#f1f1f1"
    },
    button:{
        backgroundColor: '#ff5656',
        width: '90%',
        borderRadius: 8,
        flexDirection: 'row',
        padding: 14,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    buttonText:{
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold'
    },
    content:{
        backgroundColor: '#fff',
        padding: 16,
        width: '100%',
        borderRadius: 8,
        marginTop: 16,
    },
    title:{
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 14,
        textAlign: 'center'
    },
    containerScroll:{
        width: '90%',
        marginTop: 8
    }
})