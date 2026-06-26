import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { router } from "expo-router";
import { ScrollView, StyleSheet, TextInput, TouchableOpacity } from "react-native";
import BannerImage from '../../../assets/expo.icon/Assets/banner-image.svg';
import IconWrapper2 from "../../../assets/expo.icon/Assets/icon-wrapper-2.svg";
import IconWrapper3 from "../../../assets/expo.icon/Assets/icon-wrapper-3.svg";
import IconWrapper4 from "../../../assets/expo.icon/Assets/icon-wrapper-4.svg";
import IconWrapper5 from "../../../assets/expo.icon/Assets/icon-wrapper-5.svg";
import IconWrapper from "../../../assets/expo.icon/Assets/icon-wrapper.svg";
import ImageCard2 from "../../../assets/expo.icon/Assets/image-card-2.svg";
import ImageCard from "../../../assets/expo.icon/Assets/image-card.svg";

export default function HomePage() {
    return (
        <ScrollView>
            <ThemedView style={styles.Body}>
                <BannerImage width={400} height={280} />
                <ThemedView>
                    <ThemedText style={[styles.StackTop, styles.TextDeliver]}>Deliver To</ThemedText>
                    <ThemedView style={[styles.StackTop, styles.DeliverBadge]}></ThemedView>
                </ThemedView>

                <ThemedView style={styles.WrapInputSearch}>
                    <TextInput style={styles.InputSearch} placeholder="What’s your daily needs?" />
                </ThemedView>

                <ThemedView style={styles.CategorySection}>
                    <ThemedText style={styles.SectionTitle}>Categories</ThemedText>
                    <ThemedView style={styles.CategoryRow}>
                        <ThemedView style={styles.CategoryItem}>
                            <ThemedView style={styles.IconContainer}>
                                <IconWrapper width={24} height={24} />
                            </ThemedView>
                            <ThemedText>Fruits</ThemedText>
                        </ThemedView>
                        <ThemedView style={styles.CategoryItem}>
                            <ThemedView style={styles.IconContainer}>
                                <IconWrapper2 width={24} height={24} />
                            </ThemedView>
                            <ThemedText>Fruits</ThemedText>
                        </ThemedView>
                        <ThemedView style={styles.CategoryItem}>
                            <ThemedView style={styles.IconContainer}>
                                <IconWrapper3 width={24} height={24} />
                            </ThemedView>
                            <ThemedText>Fruits</ThemedText>
                        </ThemedView>
                        <ThemedView style={styles.CategoryItem}>
                            <ThemedView style={styles.IconContainer}>
                                <IconWrapper4 width={24} height={24} />
                            </ThemedView>
                            <ThemedText>Fruits</ThemedText>
                        </ThemedView>
                        <ThemedView style={styles.CategoryItem}>
                            <ThemedView style={styles.IconContainer}>
                                <IconWrapper5 width={24} height={24} />
                            </ThemedView>
                            <ThemedText>Fruits</ThemedText>
                        </ThemedView>
                    </ThemedView>
                </ThemedView >

                <ThemedView style={styles.highlightFlashSale}>
                    <ThemedView style={styles.FlashSaleSection}>
                        <ThemedView style={styles.FlashSaleHeader}>
                            <ThemedText style={styles.SectionTitle}>Flash sale 🔥</ThemedText>
                            <TouchableOpacity>
                                <ThemedText style={styles.SectionTitle}>View All</ThemedText>
                            </TouchableOpacity>
                        </ThemedView>

                        <ThemedView style={styles.FlashSaleRow}>
                            <TouchableOpacity onPress={() => { router.push("/screen/product_details") }}>
                                <ThemedView style={styles.ProductCard}>
                                    <ThemedView style={styles.CardImageWrapper}>
                                        <ImageCard width={116} height={100} />
                                    </ThemedView>
                                    <ThemedView style={styles.CardContent}>
                                        <ThemedText style={styles.ProductTitle}>Australia beef terderloin</ThemedText>
                                        <ThemedText style={styles.ProductWeight}>450-500gr /pack</ThemedText>
                                    </ThemedView>
                                    <ThemedView style={styles.CardFooter}>
                                        <ThemedText style={styles.ProductPrice}>$40.00</ThemedText>
                                        <ThemedView style={styles.AddButton}>
                                            <ThemedText style={styles.AddButtonText}>+</ThemedText>
                                        </ThemedView>
                                    </ThemedView>
                                </ThemedView>
                            </TouchableOpacity>

                            <ThemedView style={styles.ProductCard}>
                                <ThemedView style={styles.CardImageWrapper}>
                                    <ImageCard2 width={116} height={100} />
                                </ThemedView>?
                                <ThemedView style={styles.CardContent}>
                                    <ThemedText style={styles.ProductTitle}>Australia beef terderloin</ThemedText>
                                    <ThemedText style={styles.ProductWeight}>450-500gr /pack</ThemedText>
                                </ThemedView>
                                <ThemedView style={styles.CardFooter}>
                                    <ThemedText style={styles.ProductPrice}>$40.00</ThemedText>
                                    <ThemedView style={styles.AddButton}>
                                        <ThemedText style={styles.AddButtonText}>+</ThemedText>
                                    </ThemedView>
                                </ThemedView>
                            </ThemedView>

                            <ThemedView style={styles.ProductCard}>
                                <ThemedView style={styles.CardImageWrapper}>
                                    <ImageCard2 width={116} height={100} />
                                </ThemedView>
                                <ThemedView style={styles.CardContent}>
                                    <ThemedText style={styles.ProductTitle}>Australia beef terderloin</ThemedText>
                                    <ThemedText style={styles.ProductWeight}>450-500gr /pack</ThemedText>
                                </ThemedView>
                                <ThemedView style={styles.CardFooter}>
                                    <ThemedText style={styles.ProductPrice}>$40.00</ThemedText>
                                    <ThemedView style={styles.AddButton}>
                                        <ThemedText style={styles.AddButtonText}>+</ThemedText>
                                    </ThemedView>
                                </ThemedView>
                            </ThemedView>

                            <ThemedView style={styles.ProductCard}>
                                <ThemedView style={styles.CardImageWrapper}>
                                    <ImageCard width={116} height={100} />
                                </ThemedView>
                                <ThemedView style={styles.CardContent}>
                                    <ThemedText style={styles.ProductTitle}>Australia beef terderloin</ThemedText>
                                    <ThemedText style={styles.ProductWeight}>450-500gr /pack</ThemedText>
                                </ThemedView>
                                <ThemedView style={styles.CardFooter}>
                                    <ThemedText style={styles.ProductPrice}>$40.00</ThemedText>
                                    <ThemedView style={styles.AddButton}>
                                        <ThemedText style={styles.AddButtonText}>+</ThemedText>
                                    </ThemedView>
                                </ThemedView>
                            </ThemedView>
                        </ThemedView>
                    </ThemedView >
                </ThemedView>
            </ThemedView >
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    Body: {
        width: '100%',
        height: 1897,
    },
    StackTop: {
        top: -250,
        marginHorizontal: 16,
    },
    TextDeliver: {
        fontSize: 14,
        fontWeight: '400',
        color: '#97999D',
        marginHorizontal: 16,
        marginBottom: 8,
    },
    DeliverBadge: {
        width: 145,
        height: 30,
        backgroundColor: '#fff',
        borderRadius: 20
    },
    WrapInputSearch: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    InputSearch: {
        width: 361,
        height: 54,
        backgroundColor: '#fff',
        borderColor: '#E8E9EA',
        borderWidth: 1,
        borderRadius: 30,
        paddingHorizontal: 16,
        top: -67,
    },
    SectionTitle: {
        fontSize: 16,
        fontWeight: '400',
        color: '#1C2229'
    },

    CategorySection: {
        marginHorizontal: 16,
        marginTop: -45
    },
    CategoryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 8
    },
    CategoryItem: {
        width: 60,
        height: 73,
        justifyContent: 'center',
        alignItems: 'center'
    },
    IconContainer: {
        width: 48,
        height: 48,
        backgroundColor: '#EFF7ED',
        borderRadius: 10,
        marginBottom: 8,
        justifyContent: 'center',
        alignItems: 'center'
    },

    FlashSaleSection: {
        marginHorizontal: 16,
        marginTop: 20,

    },
    FlashSaleHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8
    },
    FlashSaleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 8,
        gap: 16
    },
    ProductCard: {
        width: 140,
        height: 218,
        paddingHorizontal: 12,
        paddingTop: 12,
        borderRadius: 17,
        backgroundColor: '#fff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 5,
    },
    CardImageWrapper: {
        width: '100%',
        height: '100%',
        backgroundColor: '#fff',
        borderRadius: 16
    },
    CardContent: {
        marginTop: 8
    },
    ProductTitle: {
        fontSize: 14,
        fontWeight: '400',
        color: '#1C2229',
        top: -110,
        lineHeight: 22
    },
    ProductWeight: {
        fontSize: 10,
        fontWeight: '400',
        color: '#97999D',
        top: -115
    },
    CardFooter: {
        marginTop: 8,
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    ProductPrice: {
        fontSize: 14,
        fontWeight: '400',
        color: '#1C2229',
        top: -120
    },
    AddButton: {
        width: 24,
        height: 24,
        backgroundColor: '#EFF7ED',
        top: -120,
        borderRadius: 3,
    },
    AddButtonText: {
        fontSize: 14,
        fontWeight: '400',
        color: '#61AD4E',
        textAlign: 'center'
    },
    highlightFlashSale: {
        width: '100%',
        height: 292,
        justifyContent: 'center',
        alignContent: 'center',
        top: 25
    }
});