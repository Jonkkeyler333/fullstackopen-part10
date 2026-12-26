import { Alert, TextInput, View, StyleSheet, Pressable } from 'react-native';
import * as yup from 'yup';
import { useFormik } from 'formik';
import { useNavigate } from 'react-router-native';
import useSignUp from '../hooks/useSignUp';
import useSignIn from '../hooks/useSignIn';
import Text from './Text';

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
    username: yup.string().min(5, 'Username must be at least 5 characters').max(30, 'Username must be at most 30 characters').required('Username is required'),
    password: yup.string().min(5, 'Password must be at least 8 characters').max(50, 'Password must be at most 50 characters').required('Password is required'),
    repassword: yup.string().oneOf([yup.ref('password')], "The passwords must match").required('Password confirmation is required')
})

const SignUp = () => {
    const [signUp] = useSignUp()
    const [signIn] = useSignIn()
    const navigate = useNavigate()
    const initialValues = {
        username: '',
        password: '',
        repassword: ''
    };

    const onSubmit = async (values) => {
        const { username, password, repassword } = values;
        try {
            const { data } = await signUp({ username, password });
            Alert.alert('Success', `User ${data?.createUser?.username} created successfully!`);
            await signIn({ username, password });
            navigate('/');
        } 
        catch (error) {
            console.log(error);
            Alert.alert('Error', 'An error occurred during sign up. Please try again.');
        }
    }

    const formik = useFormik({
        initialValues,
        validationSchema,
        onSubmit
    })

    const hasErrorUsername = formik.touched.username && formik.errors.username;
    const hasErrorPassword = formik.touched.password && formik.errors.password;
    const hasErrorRepassword = formik.touched.repassword && formik.errors.repassword;

    return (
        <View style={styles.container}>
            <TextInput
                placeholder="Username"
                value={formik.values.username}
                onChangeText={formik.handleChange('username')}
                onBlur={formik.handleBlur('username')}
                style={[styles.input, hasErrorUsername && styles.inputError]}
            />
            {hasErrorUsername && (
                <Text style={{ color: 'red' }}>{formik.errors.username}</Text>
            )}
            <TextInput
                placeholder="Password"
                value={formik.values.password}
                onChangeText={formik.handleChange('password')}
                onBlur={formik.handleBlur('password')}
                style={[styles.input, hasErrorPassword && styles.inputError]}
                secureTextEntry
            />
            {hasErrorPassword && (
                <Text style={{ color: 'red' }}>{formik.errors.password}</Text>
            )}
            <TextInput
                placeholder="Confirm Password"
                value={formik.values.repassword}
                onChangeText={formik.handleChange('repassword')}
                onBlur={formik.handleBlur('repassword')}
                style={[styles.input, hasErrorRepassword && styles.inputError]}
                secureTextEntry
            />
            {hasErrorRepassword && (
                <Text style={{ color: 'red' }}>{formik.errors.repassword}</Text>
            )}
            <Pressable onPress={formik.handleSubmit}>
                <Text style={styles.button}>
                    Submit
                </Text>
            </Pressable>
        </View>
    )
}

export default SignUp;