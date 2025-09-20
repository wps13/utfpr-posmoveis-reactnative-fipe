import Ionicons from '@expo/vector-icons/Ionicons';
import { FlashList } from "@shopify/flash-list";
import { useEffect, useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

import { styles } from "@/styles";

export default function Index() {

  const data = [{
    title: "Um"
  }, {
    title: "Dois"
  }, {
    title: "Três"
  },]

  const [searchTerm, setSearchTerm] = useState('')
  const [filteredData, setFilteredData] = useState(data)

  useEffect(() => {
    const result = data.filter((item) => {
      return item.title.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase());
    });

    setFilteredData(result)
  }, [searchTerm])

  const renderItem = ({ item }) => {
    return (
      <TouchableOpacity>
        <Text style={styles.item_text}>{item.title}</Text>
        <Ionicons name="chevron-forward" size={18} color="gray" />
      </TouchableOpacity>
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
      <FlashList data={filteredData} renderItem={renderItem} style={styles.list} />
    </View>
  );
}
