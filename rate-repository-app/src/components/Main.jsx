import { StyleSheet, View } from 'react-native';
import RepositoryList from './RepositoryList';
import ReviewForm from './ReviewForm';
import SingleRepository from './repos/SingleRepository';
import AppBar from './AppBar';
import Text from './Text';
import SignUp from './SignUp';
import SignIn from './SignIn';
import ReviewList from './repos/ReviewList';
import theme from '../theme';
import { Route, Routes, Navigate} from 'react-router-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    brandHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingHorizontal: 18,
        paddingVertical: 16,
        backgroundColor: '#f6f8fa',
    },
    brandMark: {
        width: 42,
        height: 42,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 12,
        backgroundColor: theme.colors.primary,
    },
    brandMarkText: {
        color: theme.colors.textBar,
        fontSize: 18,
        fontWeight: theme.fontWeights.bold,
    },
    brandTitle: {
        fontSize: 20,
        lineHeight: 26,
        fontWeight: theme.fontWeights.bold,
    },
    brandSubtitle: {
        marginTop: 2,
        color: theme.colors.textSecondary,
        fontSize: 13,
    },
})

const Main = () => {
    return (
        <View style={styles.container}>
            <AppBar/>
            <View style={styles.brandHeader}>
                <View style={styles.brandMark}>
                    <Text style={styles.brandMarkText}>R</Text>
                </View>
                <View>
                    <Text style={styles.brandTitle}>Rate Repository</Text>
                    <Text style={styles.brandSubtitle}>
                        Explore and review open-source projects
                    </Text>
                </View>
            </View>
            <Routes>
                <Route path="/" element={<RepositoryList/>} />
                <Route path="/signin" element={<SignIn/>} />
                <Route path="*" element={<Navigate to="/" replace />} />
                <Route path="/repositories/:id" element={<SingleRepository />} />
                <Route path="/review/create" element={<ReviewForm />} />
                <Route path="/signup" element={<SignUp />} />
                <Route path='/review/me' element={<ReviewList />}/>
            </Routes>
        </View>
    )
}

export default Main;