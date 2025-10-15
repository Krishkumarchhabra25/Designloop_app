import React from 'react';
import { ScrollView, Text, View, Image, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '../../../types/navigation';
import { styles } from '../../../Components/styles/profile/ProjectTabStyles';


type projectProfileScreen = NativeStackNavigationProp<ProfileStackParamList, 'AddProjects'>;

type Project = { title: string; subtitle: string; duration: string; image: any };

const projectData: Project[] = [
  { title: 'Finsecure- Application Case Study', subtitle: 'Seamless money transfers...', duration: 'Mar 2020 - Mar 2022', image: require('../../../assets/Images/finsecure.png') },
  { title: 'AnimalAlly - Empowering animal welfare', subtitle: 'Connecting lost pets...', duration: '23 Aug 2023 - Present', image: require('../../../assets/Images/appp.jpg') },
];

const ProjectsTab = () => {
  const navigation = useNavigation<projectProfileScreen>();
  const hasProjects = projectData.length > 0;

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Projects</Text>
          <Text style={styles.headerSubtitle}>{projectData.length} Projects</Text>
        </View>
        <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('AddProjects')}>
          <Ionicons name="add" size={20} color="#4F46E5" />
        </TouchableOpacity>
      </View>

      {hasProjects ? (
        <View style={styles.timelineContainer}>
          <View style={styles.verticalLine} />
          {projectData.map((project, index) => (
            <View key={index} style={styles.timelineItem}>
              <View style={styles.dot} />
              <View style={styles.card}>
                <Image source={project.image} style={styles.banner} resizeMode="cover" />
                <View style={styles.content}>
                  <View style={styles.titleRow}>
                    <Text style={styles.title}>{project.title}</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('EditProjects')}>
                      <Ionicons name="create-outline" size={18} color="#6B7280" />
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.subtitle}>{project.subtitle}</Text>
                  <Text style={styles.duration}>{project.duration}</Text>
                  <TouchableOpacity style={styles.pdfButton}>
                    <Text style={styles.pdfButtonText}>View Project PDF</Text>
                    <Ionicons name="arrow-forward-circle" size={20} color="#4F46E5" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>
      ) : (
        <View style={styles.emptyState}>
          <TouchableOpacity style={styles.emptyAddButton} onPress={() => navigation.navigate('AddProjects')}>
            <Text style={styles.emptyAddText}>Add Project</Text>
            <Ionicons name="add-circle-outline" size={20} color="#4F46E5" style={{ marginLeft: 6 }} />
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
};

export default ProjectsTab;
