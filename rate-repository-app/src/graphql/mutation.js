import { gql } from '@apollo/client';

export const AUNTHENTICATE = gql`
    mutation authenticate($credentials: AuthenticateInput) {
        authenticate(credentials: $credentials) {
            accessToken
            expiresAt
            user {
                id
                username
            }
        }
    }
`

export const CREATE_REVIEW = gql`
    mutation createReview($data: CreateReviewInput) {
        createReview(review: $data) {
            repository {
                name
                id
            }
            rating
            text
            user {
                username
            }
        }
    }
`

export const CREATE_USER = gql`
    mutation createUser($userData: CreateUserInput){
        createUser(user: $userData) {
            username
            id
        }
    }
`

export const DELETE_REVIEW = gql`
    mutation deleteReview($deleteReviewId: ID!) {
        deleteReview(id: $deleteReviewId)
    }
`