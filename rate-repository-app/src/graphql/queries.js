import { gql } from '@apollo/client';

export const GET_REPOSITORIES = gql`
    query getAllRepositories($orderBy: AllRepositoriesOrderBy, $orderDirec: OrderDirection, $searchKeyword: String, $first: Int, $after: String) {
        repositories(orderBy: $orderBy, orderDirection: $orderDirec, searchKeyword: $searchKeyword, after: $after, first: $first){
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
                cursor
            }
            pageInfo {
                hasNextPage
                endCursor
                startCursor
            } 
        }
    }
`

export const GET_USER = gql`
    query getUser($includeReviews:Boolean = false) {
        me {
            id
            username
            reviews @include(if: $includeReviews){
                edges {
                    node {
                        text
                        rating
                        id
                        userId
                        createdAt
                        repository {
                            fullName
                            id
                        }
                    }
                }
            }
        }
    }
`

export const GET_REPOSITORY = gql`
    query getRepository($id: ID!, $first: Int, $after: String) {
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
            reviews (after: $after, first: $first) {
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
                    cursor
                }
                pageInfo {
                  endCursor
                  startCursor
                  hasNextPage
                }
            }
        }
    }
`