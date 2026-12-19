import Text from './Text';
import {StyleSheet, View, TextInput, Pressable, Alert} from 'react-native';
import { useFormik } from 'formik';
import * as yup from 'yup';
import useSignIn from '../hooks/useSignIn'
import { useNavigate } from 'react-router-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        padding: 20,
        gap: 10,
        backgroundColor: '#ffffff',
    },
    input: {
        borderWidth: 1,
        borderColor: 'gray',
        borderRadius: 5,
        padding: 10,
        marginBottom: 10,
        width: '100%'
    },
    inputError: {
        borderWidth: 1,
        borderColor: '#d73a4a',
        borderRadius: 5,
        padding: 10,
        marginBottom: 10,
        width: '100%'
    },
    button: {
        backgroundColor: '#007AFF',
        color: '#FFFFFF',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 5,
        textAlign: 'center',
        width: '100%'
    }
})

const validationSchema = yup.object().shape({
    username: yup.string().required('Username is required'),
    password: yup.string().required('Password is required')
})

export const SignInContainer = ({ onSubmit }) => {
    const initialValues = {
        username: '',
        password: ''
    };

    const formik = useFormik({
        initialValues,
        validationSchema,
        onSubmit
    })

    const hasErrorUsername = formik.touched.username && formik.errors.username;
    const hasErrorPassword = formik.touched.password && formik.errors.password;

    return (
        <View style={styles.container}>
            <Text fontSize="subheading" fontWeight="bold">
                Sign In
            </Text>
            <TextInput
                placeholder="Username"
                value={formik.values.username}
                onChangeText={formik.handleChange('username')}
                style={[styles.input, hasErrorUsername && styles.inputError]}
                onBlur={formik.handleBlur('username')}
            />
            {hasErrorUsername && (
                <Text style={{ color: 'red' }}>{formik.errors.username}</Text>
            )}
            <TextInput
                placeholder="Password"
                value={formik.values.password}
                onChangeText={formik.handleChange('password')}
                style={[styles.input, hasErrorPassword && styles.inputError]}
                onBlur={formik.handleBlur('password')}
                secureTextEntry
            />
            {hasErrorPassword && (
                <Text style={{ color: 'red' }}>{formik.errors.password}</Text>
            )}
            <Pressable onPress={formik.handleSubmit}>
                <Text fontWeight="bold" style={styles.button}>
                    Submit
                </Text>
            </Pressable>
        </View>

    )
}

const SignIn = () => {
    const [signIn, result] = useSignIn()
    const navigate = useNavigate()

    // const initialValues = {
    //     username: '',
    //     password: ''
    // };

    const onSubmit = async (values) => {
        const { username, password } = values
        console.log(values)
        try {
            const { data } = await signIn({username, password})
            Alert.alert('Sign In', `Username: ${username}`);
            console.log(data.authenticate)
            navigate('/')
        } catch (e) {
            console.log(e)
        }
    }

    // const formik = useFormik({
    //     initialValues,
    //     validationSchema,
    //     onSubmit
    // })

    // const hasErrorUsername = formik.touched.username && formik.errors.username;
    // const hasErrorPassword = formik.touched.password && formik.errors.password;

    // return (
    //     <View style={styles.container}>
    //         <Text fontSize="subheading" fontWeight="bold">
    //             Sign In
    //         </Text>
    //         <TextInput
    //             placeholder="Username"
    //             value={formik.values.username}
    //             onChangeText={formik.handleChange('username')}
    //             style={[styles.input, hasErrorUsername && styles.inputError]}
    //             onBlur={formik.handleBlur('username')}
    //         />
    //         {hasErrorUsername && (
    //             <Text style={{ color: 'red' }}>{formik.errors.username}</Text>
    //         )}
    //         <TextInput
    //             placeholder="Password"
    //             value={formik.values.password}
    //             onChangeText={formik.handleChange('password')}
    //             style={[styles.input, hasErrorPassword && styles.inputError]}
    //             onBlur={formik.handleBlur('password')}
    //             secureTextEntry
    //         />
    //         {hasErrorPassword && (
    //             <Text style={{ color: 'red' }}>{formik.errors.password}</Text>
    //         )}
    //         <Pressable onPress={formik.handleSubmit}>
    //             <Text fontWeight="bold" style={styles.button}>
    //                 Submit
    //             </Text>
    //         </Pressable>
    //     </View>

    // )
    return <SignInContainer onSubmit={onSubmit} />
}

export default SignIn;