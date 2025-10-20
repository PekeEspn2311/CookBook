import { styrec } from '@/styles/style';
import { Image, Text, View,TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

export default function ListItem({item}:any) {
    return (
            <TouchableOpacity style={styrec.recetas} onPress={() => router.push({pathname:'/detalle',params:{id:item.id}})}>
                <Image source={{ uri: item.imagen }} style={styrec.imagePlaceholder} />
                <Text style={styrec.textlist}>{item.titulo}</Text>
            </TouchableOpacity>
    );
}