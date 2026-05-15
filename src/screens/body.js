import React from "react";
import {View, Text, FlatList} from "react-native";
import people from "../data/people.json";
import styles from "../stylesheet/styles";
function Body() {
    function GetId(item) {
        return item.id;
    }
    function ShowItem({item}) {
        return(
            <View style={styles.cardItem}>
                <Text style={styles.countryName}>{item.nome}</Text>
                <Text style={styles.capitalText}>{item.emprego}</Text>
            </View>
        );
    }
    function ShowSeparator() {
        return(
            <View style={styles.separator}></View>
        );
    }
    function ShowHead() {
            return(
                <Text style={styles.headerTitle}>Pessoas</Text>
            );
        }
    return(<View><FlatList style={{flex:0.8}}
    data={people}
    keyExtractor={GetId}
    renderItem={ShowItem}
    ItemSeparatorComponent={ShowSeparator}
    ListHeaderComponent={ShowHead}/></View>); 
}
export {Body};