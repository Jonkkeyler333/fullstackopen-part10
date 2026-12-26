import { View, StyleSheet, FlatList } from 'react-native';
import Text from '../Text';
import { GET_USER } from '../../graphql/queries';
import { useQuery } from '@apollo/client/react';
import ReviewItem from '../repos/ReviewItem';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
})

const ItemSeparator = () => <View style={styles.separator} />;

const ReviewList = () => {
    const { data, loading, error} = useQuery(GET_USER, {variables: { includeReviews: true }})

    if (loading) {
        return (
            <View>
                <Text>
                    Loading ...
                </Text>
            </View>
            
        )
    }

    console.log(data)

    const reviews = data ? data?.me.reviews.edges.map(edge => edge.node) : [];

    return (
        <FlatList
            data={reviews}
            renderItem={({ item }) => <ReviewItem review={item} me={true} />}
            keyExtractor={(item) => item.id}
            ItemSeparatorComponent={ItemSeparator}
        />
    )

}

export default ReviewList;