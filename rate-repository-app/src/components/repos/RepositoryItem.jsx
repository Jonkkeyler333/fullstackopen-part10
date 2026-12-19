import { View, StyleSheet, Pressable, Alert } from 'react-native';
import theme from '../../theme';
import RepositoryInfo from './RepositoryInfo';
import RepositoryStats from './RepositoryStats'
import { useNavigate } from 'react-router-native';

const styles = StyleSheet.create({
    container: {
        backgroundColor: theme.colors.repositoryItemBackground,
    },
})

const RepositoryItem = ({ item }) => {
    const navigate = useNavigate();

    const handlePress = (id) => {
        Alert.alert(`Navigating to repository with ID: ${id}`);
        console.log(`Navigating to repository with ID: ${id}`);
        navigate(`/repositories/${id}`);
    }

    return (
        <Pressable onPress={() => handlePress(item.id)}>
            <View style={styles.container} testID="repositoryItem">
                <RepositoryInfo item={item} />
                <RepositoryStats item={item}/>
            </View>
        </Pressable>

    )
}

export default RepositoryItem