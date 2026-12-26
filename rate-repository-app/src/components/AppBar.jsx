import { View, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import Text from './Text';
import { useState } from 'react';
import Constants from 'expo-constants';
import theme from '../theme';
import AppBarTap from './AppBarTab';
import { GET_USER } from '../graphql/queries';
import { useQuery } from '@apollo/client/react'
import { useNavigate } from 'react-router-native';
import useSignOut from '../hooks/useSignOut';

const styles = StyleSheet.create({
    // quiero usar un estilo flex en fila
    container: {
        paddingTop: Constants.statusBarHeight,
        paddingBottom: 20,
        backgroundColor: theme.appBarColors.backgroundColor,
    },
    text: {
        color: theme.colors.textBar,
        fontSize: theme.fontSizes.subheading,
        fontWeight: theme.fontWeights.bold,
    },
    scrollView: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingHorizontal: 12,
        gap: 16,
    }
})

const AppBar = () => {
    const { data, loading, error } = useQuery(GET_USER)
    const navigate = useNavigate()
    const signOut = useSignOut()

    if (loading) {
        return (
            <View>
                <Text>
                    loading ...
                </Text>
            </View>
        )
    }

    const handleLogout = async () => {
        await signOut()
        Alert.alert('Sign Out');
        navigate('/')
    }

    console.log(data)

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollView} horizontal>
                <AppBarTap title="Repositories" route="/" />
                {data.me && (<AppBarTap title="Create a Review" route="/review/create" />)}
                {data.me && (<AppBarTap title="My reviews" route="/review/me" />)}
                {data.me ? 
                    (
                        <Pressable onPress={handleLogout}>
                            <Text color="textBar" fontSize="subheading" fontWeight="bold">
                                Sign Out
                            </Text>
                        </Pressable>
                    ) 
                    :
                    (
                        <AppBarTap title="Sign In" route="/signin" />
                    )
                }
                {!data.me && (<AppBarTap title="Sign Up" route="/signup" />)}
                {data?.me?.username && (
                    <Text color="textBar" fontSize="subheading" fontWeight="bold">
                        Welcome 👋🏽, {data.me.username} 
                    </Text>
                )}
            </ScrollView>
        </View>
    )
}

export default AppBar