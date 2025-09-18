import { Dispatch, SetStateAction } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Product } from "../app/types"; // 👈 Importamos el mismo Product

interface HeaderProps {
  allProducts: Product[];
  setAllProducts: Dispatch<SetStateAction<Product[]>>;
  total: number;
  countProducts: number;
  setCountProducts: Dispatch<SetStateAction<number>>;
  setTotal: Dispatch<SetStateAction<number>>;
  showModal: () => void;
}

const Header = ({
  allProducts,
  setAllProducts,
  total,
  countProducts,
  setCountProducts,
  setTotal,
  showModal,
}: HeaderProps) => {
  const clearCart = () => {
    setAllProducts([]);
    setTotal(0);
    setCountProducts(0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛒 Mi Tienda</Text>
      <View style={styles.cartInfo}>
        <Text>Total: ${total}</Text>
        <Text>Productos: {countProducts}</Text>
      </View>
      <TouchableOpacity style={styles.button} onPress={showModal}>
        <Text style={styles.buttonText}>Finalizar compra</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.buttonClear} onPress={clearCart}>
        <Text style={styles.buttonText}>Vaciar carrito</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: "#2196F3",
    borderRadius: 8,
    marginBottom: 10,
  },
  title: { fontSize: 18, fontWeight: "bold", color: "white" },
  cartInfo: { marginVertical: 5 },
  button: {
    backgroundColor: "#4CAF50",
    padding: 8,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 5,
  },
  buttonClear: {
    backgroundColor: "#E53935",
    padding: 8,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 5,
  },
  buttonText: { color: "white", fontWeight: "bold" },
});

export default Header;


