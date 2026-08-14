import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useLocalSearchParams } from "expo-router";

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  stock: number;
  brand: string;
  sku: string;
  weight: number;
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  thumbnail: string;
  images: string[];
};

export default function ProductDetailsScreen() {
  const { id } = useLocalSearchParams();

  const [product, setProduct] =
    useState<Product | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProduct = async () => {
    try {
      setError("");

      const response = await fetch(
        `https://dummyjson.com/products/${id}`
      );

      if (!response.ok) {
        throw new Error("Product not found");
      }

      const data = await response.json();

      setProduct(data);
    } catch (err) {
      console.error(err);
      setError("Unable to load product details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator
          size="large"
          color="#5C4033"
        />

        <Text style={styles.loadingText}>
          Loading product...
        </Text>
      </View>
    );
  }

  if (error || !product) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>
          {error || "Product not found."}
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Image
        source={{ uri: product.thumbnail }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.card}>
        <Text style={styles.title}>
          {product.title}
        </Text>

        <Text style={styles.price}>
          ${product.price.toFixed(2)}
        </Text>

        <View style={styles.ratingContainer}>
          <Text style={styles.rating}>
            ⭐ {product.rating}
          </Text>

          <Text style={styles.category}>
            {product.category}
          </Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>
          Description
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        <Text style={styles.sectionTitle}>
          Product Information
        </Text>

        <InfoRow
          label="Brand"
          value={product.brand || "N/A"}
        />

        <InfoRow
          label="SKU"
          value={product.sku}
        />

        <InfoRow
          label="Stock"
          value={product.stock.toString()}
        />

        <InfoRow
          label="Weight"
          value={`${product.weight}`}
        />

        <InfoRow
          label="Availability"
          value={product.availabilityStatus}
        />

        <Text style={styles.sectionTitle}>
          Shipping
        </Text>

        <Text style={styles.description}>
          {product.shippingInformation}
        </Text>

        <Text style={styles.sectionTitle}>
          Warranty
        </Text>

        <Text style={styles.description}>
          {product.warrantyInformation}
        </Text>
      </View>
    </ScrollView>
  );
}

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>
        {label}
      </Text>

      <Text style={styles.infoValue}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F4EC",
  },

  content: {
    paddingBottom: 30,
  },

  image: {
    width: "100%",
    height: 300,
    backgroundColor: "#EEEEEE",
  },

  card: {
    backgroundColor: "#FFFFFF",
    margin: 16,
    marginTop: -20,
    borderRadius: 18,
    padding: 20,

    elevation: 4,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 5,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#222222",
    marginBottom: 10,
  },

  price: {
    fontSize: 25,
    fontWeight: "700",
    color: "#2E7D32",
    marginBottom: 12,
  },

  ratingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  rating: {
    fontSize: 16,
    fontWeight: "600",
    color: "#555555",
  },

  category: {
    fontSize: 14,
    color: "#777777",
    textTransform: "capitalize",
  },

  divider: {
    height: 1,
    backgroundColor: "#EEEEEE",
    marginVertical: 20,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: "#333333",
    marginTop: 15,
    marginBottom: 8,
  },

  description: {
    fontSize: 15,
    lineHeight: 23,
    color: "#666666",
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },

  infoLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#555555",
  },

  infoValue: {
    fontSize: 15,
    color: "#777777",
    maxWidth: "55%",
    textAlign: "right",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8F4EC",
    padding: 20,
  },

  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: "#555555",
  },

  error: {
    fontSize: 18,
    color: "#B00020",
    textAlign: "center",
  },
});