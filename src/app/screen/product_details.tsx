import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { ScrollView } from "react-native";
import DetailProductImage from "../../../assets/expo.icon/Assets/detail-products-image.svg";

export default function ProductDetails() {
    return (
        <ScrollView style={{ backgroundColor: '#fff' }}>
            <ThemedView>
                <DetailProductImage width={'100%'} />
            </ThemedView>

            <ThemedView style={{ paddingHorizontal: 20, marginTop: 20 }}>
                <ThemedView>
                    <ThemedText style={{ fontSize: 24, fontWeight: 'regular', lineHeight: 34 }}>Australia beef terderloin</ThemedText>
                    <ThemedText style={{ fontSize: 10, fontWeight: 'regular', lineHeight: 14 }}>450-500gr /pack</ThemedText>
                </ThemedView>
                <ThemedView style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
                    <ThemedView style={{
                        flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', gap: 10
                    }}>
                        <ThemedView style={{ width: 29, height: 25, backgroundColor: "#EF4250", justifyContent: 'center', alignItems: 'center', borderRadius: 5 }}>
                            <ThemedText style={{ fontSize: 10, fontWeight: 'regular', lineHeight: 14, color: '#fff' }}>20%</ThemedText>
                        </ThemedView>
                        <ThemedText style={{ fontSize: 24, fontWeight: 'regular', lineHeight: 34 }}>$40.00</ThemedText>
                        <ThemedText style={{ fontSize: 16, fontWeight: 'regular', lineHeight: 14, textDecorationLine: "line-through" }}>$50.00</ThemedText>
                    </ThemedView>
                    <ThemedView style={{ flexDirection: "row", gap: 10 }}>
                        <ThemedView style={{ width: 25, height: 25, backgroundColor: "#61AD4E", justifyContent: 'center', alignItems: 'center', borderRadius: 5 }}>
                            <ThemedText style={{ alignItems: 'center', justifyContent: 'center', color: '#fff' }}>+</ThemedText>
                        </ThemedView>
                        <ThemedView style={{ width: 25, height: 25, backgroundColor: "#61AD4E", justifyContent: 'center', alignItems: 'center', borderRadius: 5 }}>
                            <ThemedText style={{ alignItems: 'center', justifyContent: 'center', color: '#fff' }}>-</ThemedText>
                        </ThemedView>
                    </ThemedView>
                </ThemedView>
            </ThemedView>

            <ThemedView style={{ width: '100%', height: 59, borderRadius: 10, justifyContent: 'center', borderColor: '#97999D', borderWidth: 1, flexDirection: 'row', marginTop: 20 }}>
                <ThemedView style={{ width: 129, height: 59, backgroundColor: 'transparent', padding: 12, justifyContent: 'center', alignItems: 'center' }}>
                    <ThemedView style={{ width: 96.33, height: 35, borderRightColor: '#000', borderRightWidth: 1, justifyContent: 'center', alignItems: "center" }}>
                        <ThemedText style={{ fontSize: 12 }}>Price</ThemedText>
                        <ThemedText style={{ fontSize: 12 }}>Stock</ThemedText>
                    </ThemedView>
                </ThemedView>
                <ThemedView style={{ width: 129, height: 59, backgroundColor: 'transparent', padding: 12, justifyContent: 'center', alignItems: 'center' }}>
                    <ThemedView style={{ width: 96.33, height: 35, borderRightColor: '#000', borderRightWidth: 1, justifyContent: 'center', alignItems: "center" }}>
                        <ThemedText style={{ fontSize: 12 }}>Price</ThemedText>
                        <ThemedText style={{ fontSize: 12 }}>Stock</ThemedText>
                    </ThemedView>
                </ThemedView>
                <ThemedView style={{ width: 129, height: 59, backgroundColor: 'transparent', padding: 12, justifyContent: 'center', alignItems: 'center' }}>
                    <ThemedView style={{ width: 96.33, height: 35, justifyContent: 'center', alignItems: "center" }}>
                        <ThemedText style={{ fontSize: 12 }}>Price</ThemedText>
                        <ThemedText style={{ fontSize: 12 }}>Stock</ThemedText>
                    </ThemedView>
                </ThemedView>
            </ThemedView>

            <ThemedView style={{ paddingHorizontal: 20, marginTop: 20 }}>
                <ThemedText style={{ fontSize: 24, fontWeight: 'regular', lineHeight: 34 }}>Description</ThemedText>
                <ThemedText style={{ fontSize: 10, fontWeight: 'regular', lineHeight: 14 }}>In terms of quality, look for well-marbled tenderloin, where fat is interspersed within the muscle. This marbling enhances the flavor and juiciness when cooked. A high-quality tenderloin should have a vibrant red color with a fine grain. When cooked properly, it should be tender enough to cut with a fork, delivering a melt-in-your-mouth experience. For the best results, it's often recommended to cook it to medium-rare, allowing the natural flavors to shine through.</ThemedText>
            </ThemedView>

            <ThemedView style={{ paddingHorizontal: 20, marginTop: 20 }}>
                <ThemedView style={{ width: '100%', height: 46, backgroundColor: '#61AD4E', borderRadius: 10 }}>
                    <ThemedText style={{ fontSize: 16, fontWeight: 'regular', lineHeight: 22, color: '#fff', textAlign: 'center', paddingTop: 12 }}>Add to Cart</ThemedText>
                </ThemedView>
            </ThemedView>
        </ScrollView>
    )
}
