import { FlatList, View, StyleSheet } from 'react-native';
import Text from './Text';
// import useRepositories from '../hooks/useRepositories';
import RepositoryItem from './repos/RepositoryItem'
import { useQuery } from '@apollo/client/react';
import { GET_REPOSITORIES } from '../graphql/queries';
import useAuthStorage from '../hooks/useAuthStorage';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

// create a pure component that renders a list of repositories, cause we want to separate the dependency (the hook) for do testing only the component, and not the hook. The hook will be tested in another test file.

export const RepositoryListContainer = ({ repositories }) => {
  const repositoriesNodes = repositories ? repositories?.edges?.map(edge => edge.node) : [];
  return (
    <FlatList
      data={repositoriesNodes}
      ItemSeparatorComponent={ItemSeparator}
      renderItem={({item}) => <RepositoryItem item={item}/>}
      keyExtractor={item => item.id}
    />
  );
}

const RepositoryList = () => {
  // const {repositories, loading} = useRepositories();
  const {data, error, loading} = useQuery(GET_REPOSITORIES, {fetchPolicy: 'cache-and-network',});
  const authStorage = useAuthStorage();
  console.log(data)

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading...</Text>
      </View>
    )
  }

  if (authStorage.getAccessToken()) {
    console.log('Access token exists');
  }

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Error: {error.message}</Text>
      </View>
    )
  }

  return <RepositoryListContainer repositories={data.repositories} />;

};

export default RepositoryList;