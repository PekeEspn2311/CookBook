import { SafeAreaView } from "react-native-safe-area-context";
import { View,Text,ImageBackground,FlatList,ScrollView,TouchableOpacity,} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { styrec } from "@/styles/style";
import { listTrending, listRecent } from "@/constants/data";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";


export default function detalle() {
  const { id } = useLocalSearchParams();
  const allRecipes = [...listTrending, ...listRecent];
  const receta = allRecipes.find((item) => item.id === id);

  if (!receta) {
    return (
      <SafeAreaView style={styrec.safe}>
        <Text style={{ color: "#fff", padding: 20 }}>Receta no encontrada</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styrec.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <ImageBackground
          source={{ uri: receta.imagen }}
          style={styrec.imgdetalle}
        >
          
          <View style={styrec.topIcons}>
            <TouchableOpacity onPress={() => router.canGoBack()}>
              <Ionicons name="close" size={24} color="white" />
            </TouchableOpacity>
            <View style={styrec.iconGroup}>
              <TouchableOpacity>
                <Ionicons name="share-social-outline" size={24} color="white" />
              </TouchableOpacity>
              <TouchableOpacity style={{ marginLeft: 15 }}>
                <Ionicons name="heart-outline" size={24} color="white" />
              </TouchableOpacity>
            </View>
          </View>

          
          <View style={styrec.textOverlay}>
            <Text style={styrec.status}>{receta.status}</Text>
            <Text style={styrec.titulo}>{receta.titulo}</Text>
          </View>
        </ImageBackground>

        <View>
          <Text style={styrec.servings}>{receta.servings}</Text>
          <FlatList
            data={receta.recipe}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <View style={styrec.viewingre}>
                <Text style={styrec.textingre}>{item.ingredient}</Text>
                <Text style={styrec.textingre}>{item.amount}</Text>
              </View>
            )}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
