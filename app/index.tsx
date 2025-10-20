
import { SafeAreaView } from "react-native-safe-area-context";
import { View, TextInput, Text, Image, FlatList } from "react-native"
import { styrec } from "@/styles/style";
import React from "react";
import ListItem from "@/components/listItem";
import {listTrending,listRecent} from '@/constants/data'

export default function receta() {

    const [value, onChange] = React.useState('');



    return (
        <SafeAreaView style={styrec.safe}>
            {/* Search bar */}
            <View style={styrec.searchContainer}>
                <TextInput
                    style={styrec.input}
                    onChangeText={onChange}
                    value={value}
                    placeholder="What do you want to eat?"
                    placeholderTextColor="#aaa"
                />
            </View>

            {/* TRENDING */}
            <View>
                <Text style={styrec.sectionTitle}>TRENDING</Text>
                <FlatList
                    data={listTrending}
                    horizontal
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => <ListItem item={item} />}
                />
            </View>
                    {/* RECENT */}
            <View>
                <Text style={styrec.sectionTitle}>RECENT</Text>
                <FlatList
                    data={listRecent}horizontal
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => <ListItem item={item} />}
                />
            </View>
        </SafeAreaView>
    );
}