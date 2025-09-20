import { FlashList } from "@shopify/flash-list";
import { useEffect, useState } from "react";
import { RefreshControl, Text, TextInput, TouchableOpacity, View } from "react-native";

import { FipeItem } from "@/models";
import { styles } from "@/styles";
import Ionicons from '@expo/vector-icons/Ionicons';

interface IFipeScreen {
    data?: FipeItem[]
    isLoading: boolean
    update: () => void
    goNext: (codigo: string) => void
}

export default function FipeScreen({ data, isLoading, update, goNext }: IFipeScreen) {
    const [searchTerm, setSearchTerm] = useState('')
    const [filteredData, setFilteredData] = useState<FipeItem[]>([])

    useEffect(() => {
        if (!data) return

        const result = data.filter((item) => {
            return item.nome.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase());
        });

        setFilteredData(result)
    }, [searchTerm, data])

    const renderItem = ({ item }: { item: FipeItem }) => {
        return (
            <TouchableOpacity
                style={styles.item}
                onPress={() => goNext(item.codigo)}
            >
                <Text style={styles.item_text}>{item.nome}</Text>
                <Ionicons name="chevron-forward" size={18} color="gray" />
            </TouchableOpacity >
        )
    }


    return (
        <View
            style={styles.container}
        >
            <TextInput
                value={searchTerm}
                onChangeText={setSearchTerm}
                style={styles.input}
                placeholder="Buscar..."
                placeholderTextColor="#666" />
            <FlashList
                data={filteredData}
                renderItem={renderItem}
                style={styles.list}
                refreshControl={<RefreshControl
                    refreshing={isLoading}
                    onRefresh={update} />} />
        </View>
    );
}