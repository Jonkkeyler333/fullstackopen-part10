import { View, StyleSheet } from 'react-native';
import Text from './../Text'
import theme from '../../theme';

const styles = StyleSheet.create({
    container:{
        flexDirection: 'row',
        alignItems: 'space-around',
        gap: 10,
        padding: 14,
    },
    textContainer: {
        flex: 1,
        alignItems: 'center',
    }
})

const formatCount = (count) => count < 1000 ? count : `${(count / 1000).toFixed(1)}k`;

const RepositoryStats = ({ item }) => {
    return (
        <View style={styles.container}>
            <View style={styles.textContainer}>
                <Text fontWeight="bold">{formatCount(item.stargazersCount)}</Text>
                <Text>Stars</Text>
            </View>
            <View style={styles.textContainer}>
                <Text fontWeight="bold">{formatCount(item.forksCount)}</Text>
                <Text>Forks</Text>
            </View>
            <View style={styles.textContainer}>
                <Text fontWeight="bold">{item.reviewCount}</Text>
                <Text>Reviews</Text>
            </View>
            <View style={styles.textContainer}>
                <Text fontWeight="bold">{item.ratingAverage}</Text>
                <Text>Rating</Text>
            </View>
        </View>
        
    )
}

export default RepositoryStats