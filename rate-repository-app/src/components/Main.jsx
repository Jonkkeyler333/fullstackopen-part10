import Constants from 'expo-constants';
import { StyleSheet, View, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import RepositoryList from './RepositoryList'
import ReviewForm from './ReviewForm';
import SingleRepository from './repos/SingleRepository'
import AppBar from './AppBar'
import Text from './Text'
import SignIn from './SignIn'
import theme from '../theme';
import { Route, Routes, Navigate} from 'react-router-native';

const styles = StyleSheet.create({
    container: {
        // marginTop: Constants.statusBarHeight,
        flex: 1,
        backgroundColor: theme.colors.background,
    }
})

const Main = () => {
    return (
        <View style={styles.container}>
            <AppBar/>
            <Text fontSize="subheading" fontWeight="bold">
                Rate Repository Application
            </Text>
            <Text>
                Your current platform is {Platform.OS}
            </Text>
            <Routes>
                <Route path="/" element={<RepositoryList/>} />
                <Route path="/signin" element={<SignIn/>} />
                <Route path="*" element={<Navigate to="/" replace />} />
                <Route path="/repositories/:id" element={<SingleRepository />} />
                <Route path="/review/create" element={<ReviewForm />} />
            </Routes>            
            {/* <RepositoryList/> */}
        </View>
    )
}

export default Main;