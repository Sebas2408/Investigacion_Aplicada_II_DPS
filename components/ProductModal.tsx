import { Image, Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Product } from "../app/types";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

const ProductModal = ({ product, onClose }: ProductModalProps) => {
  if (!product) return null;

  return (
    <Modal visible={!!product} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Image source={{ uri: product.urlImage }} style={styles.image} />
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.description}>{product.description}</Text>
          <Text style={styles.price}>${product.price}</Text>

          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeText}>Cerrar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    width: "80%",
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
  },
  image: { width: 150, height: 150, marginBottom: 15 },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  description: { fontSize: 14, textAlign: "center", marginBottom: 10 },
  price: { fontSize: 16, fontWeight: "bold", marginBottom: 20 },
  closeButton: {
    backgroundColor: "#2196F3",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  closeText: { color: "white", fontWeight: "bold" },
});

export default ProductModal;

