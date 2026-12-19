import { View, StyleSheet, TextInput, Pressable, Alert } from 'react-native';
import * as yup from 'yup';
import { useFormik } from 'formik';
import Text from './Text';
import useReview from '../hooks/useReview';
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

    // "ownerName": "zeit",
    // "rating": 99,
    // "repositoryName": "next.js",
    // "text": "Hola soy keyler ajajajaj"
const validationSchema = yup.object().shape({
    ownerName: yup.string().required('Owner name is required'),
    rating: yup.number().required('Rating is required').min(0, 'Rating must be at least 0').max(100, 'Rating must be at most 100'),
    repositoryName: yup.string().required('Repository name is required'),
    text: yup.string()
})

const ReviewForm = () => {
    const [createReview] = useReview()
    const navigate = useNavigate()

    const onSubmit = async (values) => {
        try {
            const { ownerName, repositoryName, rating, text } = values;
            const response = await createReview({ ownerName, repositoryName, rating, text });
            console.log('Review created:', response.data.createReview);
            navigate(`/repositories/${response.data.createReview.repository.id}`);
        }
        catch (e) {
            Alert.alert('Error creating review', e.message);
            console.error('Error creating review:', e);
        }
    }

    const initialValues = {
        ownerName: '',
        rating: '',
        repositoryName: '',
        text: ''
    }

    const formik = useFormik({
        initialValues,
        validationSchema,
        onSubmit
    })

    const hasErrorOwnerName = formik.touched.ownerName && formik.errors.ownerName;
    const hasErrorRating = formik.touched.rating && formik.errors.rating;
    const hasErrorRepositoryName = formik.touched.repositoryName && formik.errors.repositoryName;
    const hasErrorText = formik.touched.text && formik.errors.text;

    return (
        <View style={styles.container}>
            <TextInput 
                placeholder="Owner Name"
                value={formik.values.ownerName}
                onChangeText={formik.handleChange('ownerName')}
                style={[styles.input, hasErrorOwnerName && styles.inputError]}
                onBlur={formik.handleBlur('ownerName')}
            />
            {hasErrorOwnerName && (
                <Text style={{ color: 'red' }}>{formik.errors.ownerName}</Text>
            )}

            <TextInput 
                placeholder="Repository Name"
                value={formik.values.repositoryName}
                onChangeText={formik.handleChange('repositoryName')}
                style={[styles.input, hasErrorRepositoryName && styles.inputError]}
                onBlur={formik.handleBlur('repositoryName')}
            />
            {hasErrorRepositoryName && (
                <Text style={{ color: 'red' }}>{formik.errors.repositoryName}</Text>
            )}

            <TextInput 
                placeholder="Rating between 0 and 100"
                value={formik.values.rating}
                onChangeText={formik.handleChange('rating')}
                style={[styles.input, hasErrorRating && styles.inputError]}
                onBlur={formik.handleBlur('rating')}
            />
            {hasErrorRating && (
                <Text style={{ color: 'red' }}>{formik.errors.rating}</Text>
            )}

            <TextInput 
                placeholder="Text"
                value={formik.values.text}
                onChangeText={formik.handleChange('text')}
                style={[styles.input, hasErrorText && styles.inputError]}
                onBlur={formik.handleBlur('text')}
                multiline
                numberOfLines={4}
            />
            {hasErrorText && (
                <Text style={{ color: 'red' }}>{formik.errors.text}</Text>
            )}
            <Pressable onPress={formik.handleSubmit}>
                <Text fontWeight="bold" style={styles.button}>
                    Submit
                </Text>
            </Pressable>  

        </View>
    )

}

export default ReviewForm;