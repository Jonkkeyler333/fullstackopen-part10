import { FlatList, View, StyleSheet } from 'react-native';
import Text from './Text';
import { useState } from 'react';
// import useRepositories from '../hooks/useRepositories';
import RepositoryItem from './repos/RepositoryItem'
import { useQuery } from '@apollo/client/react';
import { GET_REPOSITORIES } from '../graphql/queries';
import useAuthStorage from '../hooks/useAuthStorage';
import { Picker } from '@react-native-picker/picker';
import { Searchbar } from 'react-native-paper';
import { useDebounce } from 'use-debounce';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
  pickerContainer: {
    margin: 12,
    borderWidth: 1,
    borderColor: '#2563eb',
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  picker: {
    height: 50,
    color: '#222',
  },
  pickerItem: {
    fontSize: 16,
    color: '#222',
  },
  searchbar: {
    borderRadius: 0,
    elevation: 0,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderColor: '#2563eb',
  },
  searchInput: {
    color: '#222',
  },
});

const FILTER_MAP = {
  latest: { orderBy: 'CREATED_AT', orderDirec: 'ASC' },
  highestRated: { orderBy: 'RATING_AVERAGE', orderDirec: 'DESC' },
  lowestRated: { orderBy: 'RATING_AVERAGE', orderDirec: 'ASC' },
}

const ItemSeparator = () => <View style={styles.separator} />;

const FilterSelection = ({ filter, keyWord, onValueChange, onSearchKeywordChange }) => {

  return (
    <View style={styles.pickerContainer}>
      <Searchbar
        placeholder="Search"
        style={styles.searchbar}
        inputStyle={styles.searchInput}
        iconColor="#6505ff"
        onChangeText={onSearchKeywordChange}
        value={keyWord}
      />
      <Picker selectedValue={filter} onValueChange={onValueChange} style={styles.picker} itemStyle={styles.pickerItem}>
        <Picker.Item label="Latest repositories" value="latest" />
        <Picker.Item label="Highest rated repositories" value="highestRated" />
        <Picker.Item label="Lowest rated repositories" value="lowestRated" />
      </Picker>
    </View>
  )

}

// create a pure component that renders a list of repositories, cause we want to separate the dependency (the hook) for do testing only the component, and not the hook. The hook will be tested in another test file.

export const RepositoryListContainer = ({
  repositories,
  filter,
  onValueFilterChange,
  keyWord,
  onSearchKeywordChange,
  onEndReached
}) => {
  const repositoriesNodes = repositories ? repositories?.edges?.map(edge => edge.node) : [];
  return (
    <FlatList
      data={repositoriesNodes}
      ItemSeparatorComponent={ItemSeparator}
      renderItem={({item}) => <RepositoryItem item={item}/>}
      keyExtractor={item => item.id}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
      ListHeaderComponent={
        <FilterSelection
          filter={filter}
          keyWord={keyWord}
          onValueChange={onValueFilterChange}
          onSearchKeywordChange={onSearchKeywordChange}
        />
      }
    />
  );
}

const RepositoryList = () => {
  // const {repositories, loading} = useRepositories();
  const [filter, setFilter] = useState('latest');
  const [keyword, setKeyword] = useState('')
  const [debouncedKeyword] = useDebounce(keyword, 500)
  const filterParams = FILTER_MAP[filter] ?? FILTER_MAP.latest;
  const variables = { orderBy: filterParams.orderBy, orderDirec: filterParams.orderDirec, searchKeyword: debouncedKeyword, first: 5 };
  const {data, previousData, fetchMore, error, loading} = useQuery(GET_REPOSITORIES, {fetchPolicy: 'cache-and-network',
    variables: variables
  });
  const repositories = data?.repositories ?? previousData?.repositories;

  const handleFetchMore = () => {
    const canFetchMore = !loading && data?.repositories?.pageInfo?.hasNextPage;

    if (!canFetchMore) {
      return;
    } else {
      console.log('Fetching more repositories...');
    }

    fetchMore({
      variables: {
        after: data.repositories.pageInfo.endCursor,
        ...variables
      }
    });

  };

  const authStorage = useAuthStorage();

  const handleValueFilterChange = (value) => {
    setFilter(value);
  }
  
  const handleSearchKeywordChange = (value) => {
    setKeyword(value);
    console.log('Search keyword changed:', value);
  }

  if (loading && !repositories) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading...</Text>
      </View>
    )
  }

  // if (authStorage.getAccessToken()) {
  //   console.log('Access token exists');
  // }

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Error: {error.message}</Text>
      </View>
    )
  }

  return <RepositoryListContainer
    repositories={repositories}
    filter={filter}
    onValueFilterChange={handleValueFilterChange}
    onSearchKeywordChange={handleSearchKeywordChange}
    keyWord={keyword} 
    onEndReached={handleFetchMore}
   />;

};

export default RepositoryList;