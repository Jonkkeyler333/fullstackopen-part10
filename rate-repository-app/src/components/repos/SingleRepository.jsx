import { FlatList, View, StyleSheet, Pressable, Alert, Linking } from 'react-native';
import { useQuery } from '@apollo/client/react';
import { useParams } from 'react-router-native';
import theme from '../../theme';
import Text from '../Text';
import RepositoryInfo from './RepositoryInfo';
import RepositoryStats from './RepositoryStats';
import ReviewItem from './ReviewItem';
import { GET_REPOSITORY } from '../../graphql/queries';

const styles = StyleSheet.create({
    list: {
        flex: 1,
    },
    container: {
        backgroundColor: theme.colors.repositoryItemBackground,
        marginBottom: 10,
    },
    button: {
        backgroundColor: '#0b3dd3',
        color: '#FFFFFF',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 5,
        textAlign: 'center',
    },
    buttonContainer: {
        marginHorizontal: 14,
        marginTop: 8,
        marginBottom: 14,
    },
    separator: {
        height: 10,
    },
});

const RepositoryHeader = ({ repository, onOpenGitHub }) => (
    <View style={styles.container} testID="repositoryItem">
        <RepositoryInfo item={repository} />
        <RepositoryStats item={repository} />
        <Pressable
            style={styles.buttonContainer}
            onPress={() => onOpenGitHub(repository.url)}
        >
            <Text fontWeight="bold" style={styles.button}>
                Open in GitHub
            </Text>
        </Pressable>
    </View>
);

const ItemSeparator = () => <View style={styles.separator} />;

const SingleRepository = () => {
    const { id } = useParams();
    const variables = { id, first: 3 };
    const { data, loading, fetchMore, error } = useQuery(GET_REPOSITORY, {
        variables: variables,
        fetchPolicy: 'cache-and-network',
    });

    const handleFetchMore = () => {
        const canFetchMore = !loading && data?.repository?.reviews.pageInfo?.hasNextPage;

        if(!canFetchMore) {
            return;
        } else {
            console.log('Fetching more reviews...');
        }

        fetchMore({
            variables:{
                after: data.repository.reviews.pageInfo.endCursor,
                ...variables
            }
        });
    };

    const handleViewUrl = async (url) => {
        const supported = await Linking.canOpenURL(url);
        if (supported) {
            try {
                await Linking.openURL(url);
            } catch (error) {
                Alert.alert('An error ocurred');
                console.log('An error ocurred', error);
            }
        } else {
            console.log('Error: Link cannot open');
        }
    };

    if (loading) {
        return <Text>Fetching Info</Text>;
    }

    if (error) {
        return <Text>Error: {error.message}</Text>;
    }

    const repository = data?.repository;    
    if (!repository) {
        return <Text>Repository not found</Text>;
    }

    const repositoryReviews = repository.reviews.edges.map(edge => edge.node);

    return (
        <FlatList
            style={styles.list}
            data={repositoryReviews}
            ItemSeparatorComponent={ItemSeparator}
            renderItem={({ item }) => <ReviewItem review={item} />}
            keyExtractor={(review) => review.id}
            onEndReached={handleFetchMore}
            onEndReachedThreshold={0.5}
            ListFooterComponent={loading ? <Text>Loading more reviews...</Text> : null}
            ListEmptyComponent={<Text>No reviews found</Text>}
            ListHeaderComponent={
                <RepositoryHeader
                    repository={repository}
                    onOpenGitHub={handleViewUrl}
                />
            }
        />
    );
};

export default SingleRepository;