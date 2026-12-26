import { StyleSheet, View, Alert } from 'react-native';
import { format } from 'date-fns';
import Text from './../Text'
import theme from '../../theme';
import { useNavigate } from 'react-router-native';
import { useMutation, useApolloClient } from '@apollo/client/react';
import { DELETE_REVIEW } from '../../graphql/mutation';
import { GET_USER } from '../../graphql/queries';
import useAuthStorage from '../../hooks/useAuthStorage';

const styles = StyleSheet.create({
    container: {
        backgroundColor: theme.colors.repositoryItemBackground,
    },
    dataContainer: {
        flex: 1,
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
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 10,
    },
    button: {
        // backgroundColor: '#0b3dd3',
        color: '#FFFFFF',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 5,
        textAlign: 'center',
    },
})

const ReviewItem = ({ review, me=false }) => {
    const navigate = useNavigate();
    const authStorage = useAuthStorage();
    const apolloClient = useApolloClient();

    const [deleteReview] = useMutation(DELETE_REVIEW, {
        refetchQueries: [
            {
                query: GET_USER,
                variables: { includeReviews: true }
            }
        ],
        awaitRefetchQueries: true,
    })

    const handleDeleteReview = async (reviewId) => {
        const accessToken = await authStorage.getAccessToken();
        const response = await deleteReview({variables: {deleteReviewId: reviewId},
             context: {headers: {Authorization: `Bearer ${accessToken}`}}
        })
        await apolloClient.resetStore();
        return response;
    }

    const onClickDeleteReview = (reviewId) => {
        Alert.alert('Delete review', 'Are you sure you want to delete this review?', [
            {
                "text": 'Cancel',
                "style": 'cancel'
            },
            {
                "text": "Delete",
                "style": 'default',
                "onPress": () => handleDeleteReview(reviewId)
            }
        ])
    }

//     const [createReview] = useMutation(CREATE_REVIEW, {
//     refetchQueries: [
//       {
//         query: GET_USER,
//         variables: { includeReviews: true }
//       }
//     ],
//     awaitRefetchQueries: true
//   });

    const handleViewRepo = (repoId) => {
        console.log(repoId)
        navigate(`/repositories/${repoId}`)
    }

    // const 

    return (
        <View style={styles.container}>
            <View style={styles.dataContainer}>
                <View style={styles.badgeContainer}>
                    <Text color='primary' fontWeight='bold' fontSize='subheading'>{review.rating}</Text>
                </View>
                <View style={styles.infoContainer}>
                    {!me && <Text fontWeight='bold' fontSize='subheading'>{review.user.username}</Text>}
                    {me && <Text fontWeight='bold' fontSize='subheading'>{review.repository.fullName}</Text>}
                    <Text>{format(new Date(review.createdAt), 'dd MMM yyyy')}</Text>
                    <Text>{review.text}</Text>
                </View>
            </View>
            {me && (
                <View style={styles.buttonContainer}>
                    <Text fontWeight="bold" style={[styles.button, { backgroundColor: '#0b3dd3', marginBottom: 10 }]} onPress={() => handleViewRepo(review.repository.id)}>
                        View Repository
                    </Text>
                    <Text fontWeight="bold" style={[styles.button, { backgroundColor: '#d32f2f', marginBottom: 10 }]} onPress={() => onClickDeleteReview(review.id)}>
                        Delete Review
                    </Text>
                </View>
            )}
        </View>
        
    )
}

export default ReviewItem