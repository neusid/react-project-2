import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import Checkbox from 'expo-checkbox';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';
import AppleIcon from '../../../assets/expo.icon/Assets/apple_icon.svg';
import BoxIcon from '../../../assets/expo.icon/Assets/box-icon.svg';
import EmailIcon from '../../../assets/expo.icon/Assets/envelope.svg';
import GoogleIcon from '../../../assets/expo.icon/Assets/google_icon.svg';
import PasswordIcon from '../../../assets/expo.icon/Assets/password.svg';

export default function HomeScreen() {
    const [email, setEmail] = useState<string>();
    const [password, setPassword] = useState<string>();
    const [checkBox, setCheckBox] = useState<boolean>(true);

    return (
        <ThemedView style={styles.container}>
            <ThemedView style={styles.heroSection}>
                <ThemedView style={styles.headLine}>
                    <ThemedView style={{ width: 40, height: 40, backgroundColor: '#EFF7ED', justifyContent: 'center', alignItems: 'center', borderRadius: 5 }}>
                        <BoxIcon width={25.96} height={25.96} />
                    </ThemedView>
                    <Text style={{ fontSize: 18, fontWeight: '400', color: '#97999D' }}>Welcome to VegBox</Text>
                    <Text style={{ fontSize: 32, fontWeight: '400', color: '#1C2229' }}>Get started now</Text>
                </ThemedView>
                <ThemedView style={styles.wrapLogin}>
                    <ThemedView style={styles.inputFieldWrap}>
                        <ThemedView style={styles.containerInput}>
                            <Text>E-mail</Text>
                            <ThemedView style={styles.inputContainer}>
                                <EmailIcon width={24} height={24} style={{ justifyContent: 'center', alignItems: 'center' }} />
                                <TextInput onChangeText={setEmail} value={email} style={styles.textInput} keyboardType="default" />
                            </ThemedView>
                        </ThemedView>

                        <ThemedView style={styles.containerInput}>
                            <Text>Password</Text>
                            <ThemedView style={styles.inputContainer}>
                                <PasswordIcon width={24} height={24} style={{ justifyContent: 'center' }} />
                                <TextInput onChangeText={setPassword} value={password} style={styles.textInput} keyboardType="default" secureTextEntry={true} />
                            </ThemedView>
                        </ThemedView>

                        <ThemedView style={styles.checkboxWrap}>
                            <ThemedView style={styles.rememberMeCheck}>
                                <Checkbox style={styles.checkboxLogin} value={checkBox} onValueChange={(newValue) => setCheckBox(newValue)} />
                                <Text>Remember me</Text>
                            </ThemedView>
                            <Text style={styles.forgotPassword}>Forgot Password?</Text>
                        </ThemedView>

                        <TouchableOpacity style={styles.buttonLogin} onPress={() => { router.push('/screen/home_page') }}>
                            <Text style={styles.textLogin}>Login</Text>
                        </TouchableOpacity>

                        <ThemedView style={{ justifyContent: 'space-between', flexDirection: 'row', alignItems: 'center' }}>
                            <ThemedView style={{ height: 1, width: '35%', backgroundColor: '#B9BABD' }}></ThemedView>
                            <Text style={{ color: '#B9BABD', fontWeight: '400', fontSize: 12 }}>Or Login With</Text>
                            <ThemedView style={{ height: 1, width: '35%', backgroundColor: '#B9BABD' }}></ThemedView>
                        </ThemedView>

                        <ThemedView style={styles.wrapSocial}>
                            <TouchableOpacity style={styles.buttonSocial} onPress={() => { }}>
                                <GoogleIcon width={24} height={24} />
                                <Text style={styles.textSocial}>Google</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.buttonSocial} onPress={() => { }}>
                                <AppleIcon width={24} height={24} />
                                <Text style={styles.textSocial}>Apple</Text>
                            </TouchableOpacity>
                        </ThemedView>

                        <ThemedView>
                            <Text style={{ textAlign: 'center', fontSize: 12, marginTop: 24 }}>
                                By signing up, you agree to the Terms of Service and Data Processing Agreement
                            </Text>
                        </ThemedView>
                    </ThemedView>
                </ThemedView>
            </ThemedView>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        flexDirection: 'row',
    },
    heroSection: {
        alignItems: 'center',
        marginTop: Spacing.six,
        flex: 1,
        paddingHorizontal: Spacing.four,
        gap: Spacing.one,
    },
    title: {
        textAlign: 'center',
    },
    code: {
        textTransform: 'uppercase',
    },
    stepContainer: {
        gap: Spacing.three,
        alignSelf: 'stretch',
        paddingHorizontal: Spacing.three,
        paddingVertical: Spacing.four,
        borderRadius: Spacing.four,
    },
    buttonLogin: {
        width: 345,
        height: 46,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#61AD4E',
        borderRadius: 12,
        marginTop: 27.5,
    },
    inputFieldWrap: {
        width: 345,
        height: 182,
        gap: 12,
        marginTop: 33
    },
    containerInput: {
        width: 345,
        height: 67,
        gap: 4
    },
    textInput: {
        padding: 10,
        width: '96%',
        height: 46,
        borderRadius: 8,
        borderColor: 'transparent',
        borderWidth: 1,
    },
    textLogin: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    checkboxWrap: {
        width: 345,
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexDirection: 'row',
    },
    checkboxLogin: {
        flexDirection: 'row',
        width: 24,
        height: 24,
        borderRadius: 8,
        borderColor: '#E8E9EA',
    },
    rememberMeCheck: {
        flexDirection: 'row',
        gap: 8
    },
    forgotPassword: {
        color: '#61AD4E'
    },
    headLine: {
        width: 345,
        height: 71,
        marginBottom: 24,
    },
    wrapLogin: {
        gap: 24,
    },
    buttonSocial: {
        width: 165,
        height: 46,
        backgroundColor: '#fff',
        borderColor: '#E8E9EA',
        borderWidth: 1,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
        flexDirection: 'row'
    },
    textSocial: {
        color: '#1C2229',
        fontWeight: '200'
    },
    wrapSocial: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        paddingHorizontal: 12,
        backgroundColor: '#f9f9f9',
        height: 50,
    },
});
