import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  thumbnail: string;
};

type ProductCardProps = {
  product: Product;
  onPress: () => void;
};

export default function ProductCard({
  product,
  onPress,
}: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: product.thumbnail }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>

        <Text style={styles.description} numberOfLines={2}>
          {product.description}
        </Text>

        <Text style={styles.category}>
          Category: {product.category}
        </Text>

        <View style={styles.infoRow}>
          <Text style={styles.price}>
            ${product.price.toFixed(2)}
          </Text>

          <Text style={styles.rating}>
            ⭐ {product.rating}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={onPress}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            View Details
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    marginBottom: 16,
    overflow: "hidden",

    elevation: 4,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },

  image: {
    width: "100%",
    height: 200,
  },

  content: {
    padding: 15,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#222222",
    marginBottom: 8,
  },

  description: {
    fontSize: 14,
    color: "#666666",
    lineHeight: 20,
    marginBottom: 10,
  },

  category: {
    fontSize: 13,
    color: "#777777",
    marginBottom: 10,
    textTransform: "capitalize",
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  price: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2E7D32",
  },

  rating: {
    fontSize: 15,
    fontWeight: "600",
    color: "#555555",
  },

  button: {
    backgroundColor: "#5C4033",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
});