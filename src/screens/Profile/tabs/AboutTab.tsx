import React, { useCallback } from "react";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { styles } from "../../../Components/styles/profile/AboutTabStyles";
import { ProfileStackParamList } from "../../../types/navigation";
import { useUserProfileViewModel } from "../viewModel/userProfileViewModel";

type ProfileScreenNavProp = NativeStackNavigationProp<
  ProfileStackParamList,
  "EditProfile"
>;

const AboutTab = () => {
  const navigation = useNavigation<ProfileScreenNavProp>();
  const { user, isLoading, isError, refetch } = useUserProfileViewModel();

  
  useFocusEffect(
    useCallback(() => {
      // When the screen is focused again, refetch latest data
      refetch();
    }, [refetch])
  );



  const summary = user?.summary || null;
  const tags = user?.designNicheTags || [];
  const experiences = user?.experience || [];
  const education = user?.education || [];

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="small" color="#4f46e5" />
      </View>
    );
  }

  if (isError) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: "red", marginBottom: 10 }}>Failed to load profile</Text>
        <TouchableOpacity onPress={() => refetch()}>
          <Ionicons name="reload-outline" size={20} color="#4f46e5" />
        </TouchableOpacity>
      </View>
    );
  }

  // 🧩 Placeholder (when no profile data exists)
  if (!summary && experiences.length === 0 && education.length === 0) {
    return (
      <ScrollView style={styles.tabContent} showsVerticalScrollIndicator={false}>
        <View style={{ marginTop: 40 }}>
          {/* Summary */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Add your profile summary</Text>
            <TouchableOpacity onPress={() => navigation.navigate("EditProfile")}>
              <Ionicons name="add-circle-outline" size={20} color="#4f46e5" />
            </TouchableOpacity>
          </View>

          {/* Experience */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Experience</Text>
            <TouchableOpacity onPress={() => navigation.navigate("AddExperince")}>
              <Ionicons name="add-circle-outline" size={20} color="#4f46e5" />
            </TouchableOpacity>
          </View>

          {/* Education */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Education</Text>
            <TouchableOpacity onPress={() => navigation.navigate("AddEducation")}>
              <Ionicons name="add-circle-outline" size={20} color="#4f46e5" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    );
  }

  const renderExperienceItem = (item: any, isLast: boolean, key: number) => (
    <View key={key} style={styles.timelineItem}>
      <View style={styles.timelineMarker}>
        <View style={styles.timelineDot} />
        {!isLast && <View style={styles.timelineLine} />}
      </View>
      <View style={styles.timelineContent}>
        <Text style={styles.timelineTitle}>{item.position}</Text>
        {item.organisation && <Text style={styles.timelineSubtitle}>{item.organisation}</Text>}
        <Text style={styles.timelineDuration}>
          {item.startedIn} - {item.currentlyWorking ? "Present" : item.workedTill}
        </Text>
        {item.summary && <Text style={styles.timelineNote}>{item.summary}</Text>}
      </View>
      <TouchableOpacity onPress={() => navigation.navigate("EditExperince")}>
        <Ionicons name="create-outline" size={18} color="#4f46e5" />
      </TouchableOpacity>
    </View>
  );

  const renderEducationItem = (item: any, isLast: boolean, key: number) => (
    <View key={key} style={styles.timelineItem}>
      <View style={styles.timelineMarker}>
        <View style={styles.timelineDot} />
        {!isLast && <View style={styles.timelineLine} />}
      </View>
      <View style={styles.timelineContent}>
        <Text style={styles.timelineTitle}>{item.schoolOrCollege}</Text>
        {item.degree && (
          <Text style={styles.timelineSubtitle}>
            {item.degree} ({item.stream})
          </Text>
        )}
        <Text style={styles.timelineDuration}>
          {item.startedIn} - {item.currentlyStudying ? "Present" : item.studiedTill}
        </Text>
        {item.summary && <Text style={styles.timelineNote}>{item.summary}</Text>}
      </View>
      <TouchableOpacity onPress={() => navigation.navigate("EditEducation")}>
        <Ionicons name="create-outline" size={18} color="#4f46e5" />
      </TouchableOpacity>
    </View>
  );

  return (
    <ScrollView style={styles.tabContent} showsVerticalScrollIndicator={false}>
      {/* 🧾 Summary Section */}
      {summary ? (
        <TouchableOpacity
          style={styles.summaryContainer}
          onPress={() => navigation.navigate("EditProfile")}
        >
          <Text style={styles.sectionTitle}>Summary</Text>
          <Text style={styles.summaryText}>{summary}</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Add your profile summary</Text>
          <TouchableOpacity onPress={() => navigation.navigate("EditProfile")}>
            <Ionicons name="add-circle-outline" size={20} color="#4f46e5" />
          </TouchableOpacity>
        </View>
      )}

      {/* 🏷️ Tags */}
      {tags.length > 0 && (
        <View style={styles.tagsWrapper}>
          {tags.map((tag, index) => (
            <View key={tag + index} style={styles.tagChip}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      )}

      {/* 💼 Experience */}
      <View style={styles.sectionWrapper}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Experience</Text>
          <TouchableOpacity onPress={() => navigation.navigate("AddExperince")}>
            <Ionicons name="add-circle-outline" size={20} color="#4f46e5" />
          </TouchableOpacity>
        </View>

        {experiences.length > 0 ? (
          experiences.map((item, idx) =>
            renderExperienceItem(item, idx === experiences.length - 1, idx)
          )
        ) : (
          <Text style={styles.sectionNote}>No experience added yet</Text>
        )}
      </View>

      {/* 🎓 Education */}
      <View style={styles.sectionWrapperBottom}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Education</Text>
          <TouchableOpacity onPress={() => navigation.navigate("AddEducation")}>
            <Ionicons name="add-circle-outline" size={20} color="#4f46e5" />
          </TouchableOpacity>
        </View>

        {education.length > 0 ? (
          education.map((item, idx) =>
            renderEducationItem(item, idx === education.length - 1, idx)
          )
        ) : (
          <Text style={styles.sectionNote}>No education added yet</Text>
        )}
      </View>
    </ScrollView>
  );
};

export default AboutTab;