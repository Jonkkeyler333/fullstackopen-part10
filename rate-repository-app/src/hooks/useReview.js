import { useMutation, useApolloClient } from '@apollo/client/react';
import { CREATE_REVIEW } from '../graphql/mutation';
import useAuthStorage from './useAuthStorage';

const useReview = () => {
    const [mutate, result] = useMutation(CREATE_REVIEW)
    const authStorage = useAuthStorage()
    const apolloClient = useApolloClient()

    const createReview = async ({ ownerName, repositoryName, rating, text }) => {
        const accessToken = await authStorage.getAccessToken();
        const response = await mutate({variables: {
            data: {ownerName, repositoryName, rating: parseInt(rating), text},
        }, context: {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        }})
        await apolloClient.resetStore();
        return response;
    }

    return [createReview, result]
}

export default useReview;