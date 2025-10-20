import { StyleSheet } from "react-native";

export const styrec = StyleSheet.create({
  input: {
    backgroundColor: "#1e1e1e",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
    fontSize: 16,
    color: "#fff",
    marginHorizontal: 15,
  },
  imagePlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginBottom: 5,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ff2d87",
    marginTop: 20,
    marginLeft: 15,
    marginBottom: 10,
  },

  searchContainer: {
    marginTop: 10,
    marginBottom: 20,
  },

  recetas: {
    marginLeft: 15,
    marginBottom: 20,
    alignItems: "center",
  },
  textlist: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 5,
    width: 100,
  },
  safe: {
    flex: 1,
    backgroundColor: "#000000", // Fondo negro puro como la imagen
  },

  // Imagen con contenido superpuesto
  imgdetalle: {
    width: "100%",
    height: 300,
    justifyContent: "flex-end", // Para que el texto quede abajo
  },

  // Fondo semitransparente para texto sobre la imagen
  textOverlay: {
    paddingHorizontal: 15,
    paddingBottom: 20,
    backgroundColor: "rgba(0,0,0,0.4)", // Oscurece ligeramente el fondo para mejor lectura
  },

  // Botones arriba sobre la imagen
  topIcons: {
    position: "absolute",
    top: 50,
    left: 15,
    right: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  iconGroup: {
    flexDirection: "row",
  },

  status: {
    color: "#FFFFFF", // Texto blanco para TRENDING
    fontSize: 12,
    fontWeight: "700",
    marginLeft: 0, // ya no hay margen porque está dentro de textOverlay
    marginBottom: 5,
  },

  titulo: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "700",
    marginLeft: 0, // sin margen porque está dentro de textOverlay
    marginBottom: 20,
  },

  servings: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "400",
    marginLeft: 15,
    marginBottom: 10,
  },

  viewingre: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#333333", // Línea gris muy oscura
  },

  textingre: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "400",
  },
});
