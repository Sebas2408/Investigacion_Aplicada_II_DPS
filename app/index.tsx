import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ConfirmModal from "../components/ConfirmModal";
import Header from "../components/Header";
import ProductList from "../components/ProductList";
import { Product } from "./types";

const PRODUCTS: Product[] = [
  {
    id: 1,
    title: "Computadora portátil Lenovo ThinkPad X1",
    price: 1200,
    urlImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvwDhWuy9mimJWpsMJeHCm-jrkeMR1xtBR5A&s",
    description:
      "Computadora portátil de alto rendimiento con procesador Intel Core i7, 16 GB de RAM y 512 GB SSD. Ideal para profesionales y ejecutivos.",
    quantity: 1,
  },
  {
    id: 2,
    title: "Computadora de escritorio HP Pavilion",
    price: 800,
    urlImage:
      "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/lowres/c08213973.png",
    description:
      "Computadora de escritorio HP Pavilion con procesador AMD Ryzen 5, 8 GB de RAM y 1 TB HDD. Perfecta para el hogar y la oficina.",
    quantity: 1,
  },
  {
    id: 3,
    title: "Mouse inalámbrico Logitech MX Master 3",
    price: 100,
    urlImage:
      "https://resource.logitech.com/w_692,c_lpad,ar_4:3,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-3-business/gallery/mx-master-3-for-business-graphite-gallery-6.png?v=1",
    description:
      "Mouse inalámbrico ergonómico con múltiples botones personalizables, alta precisión y batería de larga duración. Ideal para profesionales.",
    quantity: 1,
  },
];

export default function App() {
  const [cart, setCart] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [countProducts, setCountProducts] = useState(0);
  const [isModalVisible, setIsModalVisible] = useState(false);

  // 👇 Estado de carga
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // 2 segundos
    return () => clearTimeout(timer);
  }, []);

  const onAddProduct = (product: Product) => {
    const existingProduct = cart.find((item) => item.id === product.id);

    if (existingProduct) {
      const updatedCart = cart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }

    setTotal(total + product.price);
    setCountProducts(countProducts + 1);
  };

  const showModal = () => setIsModalVisible(true);
  const hideModal = () => setIsModalVisible(false);

  const handleConfirm = () => {
    setCart([]);
    setTotal(0);
    setCountProducts(0);
    hideModal();
  };

  // 👇 Mostrar loader antes de renderizar la app
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4CAF50" />
        <Text style={styles.loadingText}>Cargando productos...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header
        allProducts={cart}
        setAllProducts={setCart}
        total={total}
        countProducts={countProducts}
        setCountProducts={setCountProducts}
        setTotal={setTotal}
        showModal={showModal}
      />
      <ProductList products={PRODUCTS} onAddProduct={onAddProduct} />
      <ConfirmModal
        visible={isModalVisible}
        onClose={hideModal}
        onConfirm={handleConfirm}
        total={total}
        countProducts={countProducts}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    padding: 10,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#333",
    fontWeight: "bold",
  },
});

