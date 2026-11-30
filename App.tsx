import React, { useState } from "react";
import {
  Image,
  Linking,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";

type Project = {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  image: string;
  url?: string;
};

const projects: Project[] = [
  {
    id: "1",
    name: "Lavado Express",
    description:
      "Limpieza exterior cuidadosa para devolverle el brillo a tu auto.",
    technologies: ["Espuma activa", "Enjuague", "Secado a mano"],
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "2",
    name: "Detallado Premium",
    description:
      "Limpieza profunda del interior y cuidado de las superficies de tu vehículo.",
    technologies: ["Aspirado profundo", "Limpieza interior", "Protección UV"],
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "4",
    name: "Portfolio App",
    description:
      "Aplicación desarrollada durante el curso de desarrollo móvil.",
    technologies: ["React Native", "TypeScript"],
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900",
    url: "https://github.com/Rafa1234447/ProFolio",
  },
];

const skills = [
  {
    name: "Cuidado exterior",
    description: "Productos adecuados para proteger la pintura y los rines.",
  },
  {
    name: "Interior impecable",
    description: "Atención a tapicería, tablero y cada rincón del vehículo.",
  },
  {
    name: "Atención al detalle",
    description: "Terminados a mano para que tu auto salga reluciente.",
  },
];

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [search, setSearch] = useState("");
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const isWide = width >= 700;
  const columns = width >= 1100 ? 3 : isWide || isLandscape ? 2 : 1;
  const cardWidth = columns === 1 ? "100%" : columns === 2 ? "48%" : "31%";

  const normalizedSearch = search.trim().toLowerCase();
  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(normalizedSearch),
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={[styles.header, { paddingTop: isLandscape ? 22 : 48 }]}>
        <Text style={styles.brandEyebrow}>AUTOLAVADO</Text>
        <Text style={styles.title}>Brillo Express</Text>
        <Text style={styles.subtitle}>Cuidado que se nota en cada detalle</Text>
      </View>

      {selectedProject ? (
        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.contentContainer}
        >
          <Pressable
            accessibilityRole="button"
            style={styles.backButton}
            onPress={() => setSelectedProject(null)}
          >
            <Text style={styles.backText}>← Volver al catálogo</Text>
          </Pressable>

          <View
            style={[
              styles.detailLayout,
              isWide && isLandscape && styles.detailLayoutWide,
            ]}
          >
            <Image
              source={{ uri: selectedProject.image }}
              style={[
                styles.detailImage,
                isWide && isLandscape && styles.detailImageWide,
              ]}
              resizeMode="cover"
            />

            <View style={styles.detailInfo}>
              <Text style={styles.projectName}>{selectedProject.name}</Text>
              <Text style={styles.description}>
                {selectedProject.description}
              </Text>

              <Text style={styles.sectionTitle}>
                {selectedProject.url ? "Tecnologías" : "Este servicio incluye"}
              </Text>
              <View style={styles.technologyList}>
                {selectedProject.technologies.map((technology) => (
                  <Text key={technology} style={styles.technologyChip}>
                    {technology}
                  </Text>
                ))}
              </View>

              {selectedProject.url ? (
                <Pressable
                  accessibilityRole="link"
                  style={styles.button}
                  onPress={() => Linking.openURL(selectedProject.url!)}
                >
                  <Text style={styles.buttonText}>Ver repositorio</Text>
                </Pressable>
              ) : (
                <Text style={styles.detailNote}>
                  Servicio realizado con productos seleccionados para tu auto.
                </Text>
              )}
            </View>
          </View>
        </ScrollView>
      ) : (
        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.contentContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.welcomePanel}>
            <Text style={styles.welcomeEyebrow}>BRILLO Y PROTECCIÓN</Text>
            <Text style={styles.welcomeTitle}>Tu auto merece brillar.</Text>
            <Text style={styles.welcomeText}>
              Elige el cuidado ideal y déjalo en nuestras manos.
            </Text>
          </View>

          <Text style={styles.sectionTitle}>Servicios y proyectos</Text>

          <View style={styles.searchRow}>
            <TextInput
              accessibilityLabel="Buscar proyectos por nombre"
              style={styles.searchInput}
              placeholder="Buscar servicio o proyecto..."
              placeholderTextColor="#64748B"
              value={search}
              onChangeText={setSearch}
              returnKeyType="search"
            />
            <Pressable
              accessibilityRole="button"
              style={styles.clearButton}
              onPress={() => setSearch("")}
            >
              <Text style={styles.buttonText}>Limpiar</Text>
            </Pressable>
          </View>

          {filteredProjects.length > 0 ? (
            <View style={styles.cardGrid}>
              {filteredProjects.map((project) => (
                <Pressable
                  accessibilityRole="button"
                  key={project.id}
                  style={[styles.card, { width: cardWidth }]}
                  onPress={() => setSelectedProject(project)}
                >
                  <Image
                    source={{ uri: project.image }}
                    style={styles.cardImage}
                    resizeMode="cover"
                  />
                  <Text style={styles.cardCategory}>
                    {project.url ? "PROYECTO" : "SERVICIO"}
                  </Text>
                  <Text style={styles.projectName}>{project.name}</Text>
                  <Text style={styles.description}>{project.description}</Text>
                  <Text style={styles.viewMore}>
                    {project.url ? "Ver detalles →" : "Conocer servicio →"}
                  </Text>
                </Pressable>
              ))}
            </View>
          ) : (
            <Text style={styles.emptyText}>No se encontraron proyectos.</Text>
          )}

          <Text style={[styles.sectionTitle, styles.skillsHeading]}>
            Nuestro cuidado
          </Text>
          <View style={styles.cardGrid}>
            {skills.map((skill) => (
              <View
                key={skill.name}
                style={[styles.skillCard, { width: cardWidth }]}
              >
                <Text style={styles.skillName}>{skill.name}</Text>
                <Text style={styles.description}>{skill.description}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7FB",
  },
  header: {
    backgroundColor: "#0B172A",
    paddingHorizontal: 24,
    paddingBottom: 22,
    borderBottomWidth: 4,
    borderBottomColor: "#FACC15",
  },
  brandEyebrow: {
    color: "#FACC15",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 4,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#CBD5E1",
    fontSize: 16,
    marginTop: 5,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    width: "100%",
    maxWidth: 1160,
    alignSelf: "center",
    padding: 20,
    paddingBottom: 36,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#0B172A",
  },
  welcomePanel: {
    backgroundColor: "#10213D",
    borderRadius: 18,
    padding: 22,
    marginBottom: 26,
    borderLeftWidth: 5,
    borderLeftColor: "#FACC15",
  },
  welcomeEyebrow: {
    color: "#FACC15",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  welcomeTitle: {
    color: "#FFFFFF",
    fontSize: 25,
    lineHeight: 31,
    fontWeight: "800",
  },
  welcomeText: {
    color: "#CBD5E1",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 15,
    paddingVertical: 13,
    borderRadius: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#D5DEE9",
    color: "#0B172A",
  },
  clearButton: {
    backgroundColor: "#1457D9",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginLeft: 10,
  },
  cardGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 16,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 12,
    minWidth: 0,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    overflow: "hidden",
  },
  cardImage: {
    width: "100%",
    aspectRatio: 1.8,
    borderRadius: 10,
    marginBottom: 12,
    backgroundColor: "#DCE7F5",
  },
  cardCategory: {
    alignSelf: "flex-start",
    color: "#10213D",
    backgroundColor: "#FACC15",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 12,
    marginBottom: 9,
  },
  detailLayout: {
    width: "100%",
  },
  detailLayoutWide: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  detailImage: {
    width: "100%",
    aspectRatio: 1.65,
    borderRadius: 12,
    marginBottom: 20,
    backgroundColor: "#DCE7F5",
  },
  detailImageWide: {
    width: "46%",
    aspectRatio: 1.15,
    marginRight: 24,
  },
  detailInfo: {
    flex: 1,
    minWidth: 0,
  },
  projectName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0B172A",
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
    color: "#64748B",
    marginBottom: 10,
  },
  viewMore: {
    color: "#1457D9",
    fontWeight: "bold",
    marginTop: 8,
  },
  backButton: {
    alignSelf: "flex-start",
    marginBottom: 20,
  },
  backText: {
    color: "#1457D9",
    fontSize: 17,
    fontWeight: "bold",
  },
  technologyList: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 2,
  },
  technologyChip: {
    color: "#10213D",
    backgroundColor: "#E7EEF8",
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginRight: 8,
    marginBottom: 8,
  },
  button: {
    backgroundColor: "#1457D9",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 12,
    marginBottom: 30,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  emptyText: {
    textAlign: "center",
    color: "#64748B",
    fontSize: 16,
    marginTop: 20,
    marginBottom: 24,
  },
  skillsHeading: {
    marginTop: 32,
  },
  detailNote: {
    color: "#64748B",
    fontSize: 14,
    lineHeight: 21,
    marginTop: 12,
    marginBottom: 24,
  },
  skillCard: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    minWidth: 0,
    borderLeftWidth: 4,
    borderLeftColor: "#FACC15",
  },
  skillName: {
    color: "#0B172A",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
});
