import { gql } from '@apollo/client';

export const GET_REPOSITORIES = gql`
    query getAllRepositories {
        repositories{
            edges {
                node {
                    id
                    name
                    ownerName	
                    createdAt	
                    fullName	
                    reviewCount	
                    ratingAverage	
                    forksCount	
                    stargazersCount	
                    description	
                    language	
                    ownerAvatarUrl
                }
            } 
        }
    }
`

export const GET_USER = gql`
    query getUser {
        me {
            id
            username
        }
    }
`

export const GET_REPOSITORY = gql`
    query getRepository($id: ID!) {
        repository(id: $id) {
            id
            name
            ownerName	
            createdAt	
            fullName	
            reviewCount	
            ratingAverage	
            forksCount	
            stargazersCount	
            description	
            language	
            ownerAvatarUrl
            url
            reviews {
                edges {
                    node {
                    id
                    text
                    rating
                    createdAt
                    user {
                            id
                            username
                        }
                    }
                }
            }
        }
    }
`