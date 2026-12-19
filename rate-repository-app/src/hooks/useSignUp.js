import { useMutation, useApolloClient  } from '@apollo/client/react';
import { CREATE_USER } from '../graphql/mutation';

const useSignUp = () => {
    const [mutate, result] = useMutation(CREATE_USER)
    const apolloClient = useApolloClient()

    const signUp = async ({ username, password }) => {
        const response = await mutate({ variables : {
            userData: {username, password},
        }})
        await apolloClient.resetStore();
        return response
    }

    return [signUp, result]
}

export default useSignUp;