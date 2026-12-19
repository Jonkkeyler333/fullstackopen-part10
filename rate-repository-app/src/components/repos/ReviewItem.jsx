import { StyleSheet, View } from 'react-native';
import { format } from 'date-fns';
import Text from './../Text'

import theme from '../../theme';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.repositoryItemBackground,
        flexDirection: 'row',
        alignItems: 'center',
    },
    textContainer: {
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 14,
    },
    infoContainer: {
        flex: 1,
        padding: 12,
        minWidth: 0,
        justifyContent: 'center',
    },
    badgeContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        width: 50,
        height: 50,
        borderWidth: 2,
        borderColor: theme.colors.primary,
        borderRadius: 25,
        marginRight: 5,
        marginLeft: 10,
    }
})

const ReviewItem = ({ review }) => {
    return (
        <View style={styles.container}>
            <View style={styles.badgeContainer}>
                <Text color='primary' fontWeight='bold' fontSize='subheading'>{review.rating}</Text>
            </View>
            <View style={styles.infoContainer}>
                <Text fontWeight='bold' fontSize='subheading'>{review.user.username}</Text>
                <Text>{format(new Date(review.createdAt), 'dd MMM yyyy')}</Text>
                <Text>{review.text}</Text>
            </View>
        </View>
    )
}

export default ReviewItem