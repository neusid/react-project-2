import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import DetailProductImage from "../../../assets/expo.icon/Assets/detail-products-image.svg";

export default function ProductDetails() {
    return (
        <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            <ThemedView style={styles.imageContainer}>
                <DetailProductImage width={'100%'} />
            </ThemedView>

            <ThemedView style={styles.contentPadding}>
                <ThemedView>
                    <ThemedText style={styles.productTitle}>Australia beef tenderloin</ThemedText>
                    <ThemedText style={styles.productWeight}>450-500gr /pack</ThemedText>
                </ThemedView>

                <ThemedView style={styles.priceRow}>
                    <ThemedView style={styles.priceLeft}>
                        <ThemedView style={styles.discountBadge}>
                            <ThemedText style={styles.discountText}>20%</ThemedText>
                        </ThemedView>
                        <ThemedText style={styles.currentPrice}>$40.00</ThemedText>
                        <ThemedText style={styles.oldPrice}>$50.00</ThemedText>
                    </ThemedView>

                    <ThemedView style={styles.counterWrap}>
                        <TouchableOpacity style={styles.counterBtn}>
                            <ThemedText style={styles.counterBtnText}>-</ThemedText>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.counterBtn}>
                            <ThemedText style={styles.counterBtnText}>+</ThemedText>
                        </TouchableOpacity>
                    </ThemedView>
                </ThemedView>
            </ThemedView>

            <ThemedView style={styles.infoBadgeContainer}>
                <ThemedView style={styles.badgeColumn}>
                    <ThemedView style={styles.badgeBorderRight}>
                        <ThemedText style={styles.badgeTitle}>Price</ThemedText>
                        <ThemedText style={styles.badgeSub}>Stock</ThemedText>
                    </ThemedView>
                </ThemedView>
                <ThemedView style={styles.badgeColumn}>
                    <ThemedView style={styles.badgeBorderRight}>
                        <ThemedText style={styles.badgeTitle}>Price</ThemedText>
                        <ThemedText style={styles.badgeSub}>Stock</ThemedText>
                    </ThemedView>
                </ThemedView>
                <ThemedView style={styles.badgeColumn}>
                    <ThemedView style={styles.badgeNoBorder}>
                        <ThemedText style={styles.badgeTitle}>Price</ThemedText>
                        <ThemedText style={styles.badgeSub}>Stock</ThemedText>
                    </ThemedView>
                </ThemedView>
            </ThemedView>

            <ThemedView style={styles.contentPadding}>
                <ThemedText style={styles.sectionTitle}>Description</ThemedText>
                <ThemedText style={styles.descriptionText}>
                    In terms of quality, look for well-marbled tenderloin, where fat is interspersed within the muscle.
                    This marbling enhances the flavor and juiciness when cooked. A high-quality tenderloin should have
                    a vibrant red color with a fine grain. When cooked properly, it should be tender enough to cut with
                    a fork, delivering a melt-in-your-mouth experience. For the best results, it's often recommended
                    to cook it to medium-rare, allowing the natural flavors to shine through.
                </ThemedText>
            </ThemedView>

            <ThemedView style={styles.buttonPadding}>
                <TouchableOpacity style={styles.addToCartBtn} activeOpacity={0.8}>
                    <ThemedText style={styles.addToCartText}>Add to Cart</ThemedText>
                </TouchableOpacity>
            </ThemedView>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    scrollContainer: {
        backgroundColor: '#fff',
    },
    imageContainer: {
        width: '100%',
        backgroundColor: '#f9f9f9',
    },
    contentPadding: {
        paddingHorizontal: 20,
        marginTop: 20,
    },
    productTitle: {
        fontSize: 24,
        fontWeight: 'normal',
        lineHeight: 34,
        color: '#1C2229',
    },
    productWeight: {
        fontSize: 12,
        fontWeight: 'normal',
        lineHeight: 16,
        color: '#97999D',
        marginTop: 2,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 16,
    },
    priceLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap: 10,
    },
    discountBadge: {
        width: 34,
        height: 24,
        backgroundColor: "#EF4250",
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 5,
    },
    discountText: {
        fontSize: 11,
        fontWeight: 'bold',
        color: '#fff',
    },
    currentPrice: {
        fontSize: 24,
        fontWeight: 'bold',
        lineHeight: 34,
        color: '#1C2229',
    },
    oldPrice: {
        fontSize: 16,
        fontWeight: 'normal',
        textDecorationLine: "line-through",
        color: '#97999D',
    },
    counterWrap: {
        flexDirection: "row",
        gap: 10,
    },
    counterBtn: {
        width: 28,
        height: 28,
        backgroundColor: "#61AD4E",
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 6,
    },
    counterBtnText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    infoBadgeContainer: {
        width: '90%',
        height: 64,
        borderRadius: 10,
        borderColor: '#E8E9EA',
        borderWidth: 1,
        flexDirection: 'row',
        marginTop: 24,
        alignSelf: 'center',
        backgroundColor: '#F9FAFB',
    },
    badgeColumn: {
        flex: 1,
        backgroundColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center',
    },
    badgeBorderRight: {
        width: '100%',
        height: 35,
        borderRightColor: '#E8E9EA',
        borderRightWidth: 1,
        justifyContent: 'center',
        alignItems: "center",
    },
    badgeNoBorder: {
        width: '100%',
        height: 35,
        justifyContent: 'center',
        alignItems: "center",
    },
    badgeTitle: {
        fontSize: 12,
        fontWeight: '600',
        color: '#1C2229',
    },
    badgeSub: {
        fontSize: 11,
        color: '#97999D',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        lineHeight: 26,
        color: '#1C2229',
        marginBottom: 8,
    },
    descriptionText: {
        fontSize: 13,
        fontWeight: 'normal',
        lineHeight: 20,
        color: '#4B5563',
        textAlign: 'justify',
    },
    buttonPadding: {
        paddingHorizontal: 20,
        marginTop: 32,
        marginBottom: 24,
    },
    addToCartBtn: {
        width: '100%',
        height: 48,
        backgroundColor: '#61AD4E',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    addToCartText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#fff',
    },
});