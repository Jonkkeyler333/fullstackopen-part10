import { useMutation, useApolloClient  } from '@apollo/client/react';
import { AUNTHENTICATE } from '../graphql/mutation';
import useAuthStorage from './useAuthStorage';

const useSignIn = () => {
    const [mutate, result] = useMutation(AUNTHENTICATE)
    const authStorage = useAuthStorage()
    const apolloClient = useApolloClient()

    const signIn = async ({ username, password }) => {
        const response = await mutate({ variables : {
            credentials: {username, password},
        }})
        await authStorage.setAccessToken(response.data.authenticate.accessToken);
        await apolloClient.resetStore();
        return response
    }

    return [signIn, result]
}

export default useSignIn;