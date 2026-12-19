import { StyleSheet } from 'react-native';
import Text from './Text';
import { Link } from 'react-router-native';

const styles = StyleSheet.create({
    container: {    
        textAlign: 'center',
    }
})

const AppBarTap = ({ title, route }) => {
    return (
        <Link to={route} style={styles.container}>                
            <Text color="textBar" fontSize="subheading" fontWeight="bold">
                {title ?? 'AppBar'}
            </Text>
        </Link>
        
    )
}

export default AppBarTap;