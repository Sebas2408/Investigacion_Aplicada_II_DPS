import { useState } from "react";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Product } from "../app/types";
import ProductModal from "./ProductModal";

interface Props {
  products: Product[];
  onAddProduct: (product: Product) => void;
}

const ProductList = ({ products, onAddProduct }: Props) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleImageClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const closeModal = () => {
    setSelectedProduct(null);
  };

  return (
    <View style={styles.container}>
      {products.length === 0 ? (
        <Text style={styles.empty}>No hay productos disponibles</Text>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <TouchableOpacity onPress={() => handleImageClick(item)}>
                <Image source={{ uri: item.urlImage }} style={styles.image} />
              </TouchableOpacity>
              <View style={styles.info}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.price}>${item.price}</Text>
                <TouchableOpacity style={styles.button} onPress={() => onAddProduct(item)}>
                  <Text style={styles.buttonText}>Añadir al carrito</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}

      <ProductModal product={selectedProduct} onClose={closeModal} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  empty: { textAlign: "center", marginTop: 50 },
  item: {
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "white",
  },
  image: { width: "100%", height: 150 },
  info: { padding: 10 },
  title: { fontSize: 16, fontWeight: "bold" },
  price: { fontSize: 14, marginVertical: 5 },
  button: {
    backgroundColor: "#2196F3",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
  },
  buttonText: { color: "white", fontWeight: "bold" },
});

export default ProductList;
