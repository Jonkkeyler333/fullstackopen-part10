import { View, StyleSheet, Image } from 'react-native';
import theme from '../../theme';
import Text from '../Text';

const styles = StyleSheet.create({
    container: {
        padding: 14,
        flexDirection: 'row',
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: 16,
    },
    textContainer: {
        flexDirection: 'column',
        justifyContent: 'center',
    },
    infoContainer: {
        flex: 1,
        minWidth: 0,
        justifyContent: 'center',
    },
    badge: {
        backgroundColor: '#0875D1',
        color: '#FFFFFF',
        fontSize: theme.fontSizes.body,
        marginTop: 6,
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 7,
        overflow: 'hidden',
        alignSelf: 'flex-start',
    },
});

const RepositoryInfo = ({ item }) => {
    return (
        <View style={styles.container}>
            <View style={styles.textContainer}>
                <Image source={{uri: item.ownerAvatarUrl}} style={styles.avatar} />
            </View>
            <View style={styles.infoContainer}>
                <Text fontWeight="bold" fontSize="subheading">{item.fullName}</Text>
                <Text>{item.description}</Text>
                <Text style={styles.badge}>{item.language}</Text>
            </View>
        </View>
    )
}

export default RepositoryInfo