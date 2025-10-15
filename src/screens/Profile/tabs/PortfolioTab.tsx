import React from 'react';
import { ScrollView, TextInput, View, Image } from 'react-native';
import { styles } from '../../../Components/styles/profile/PortfolioTabStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';


const socialLinks = [
  { label: 'Enter behance username', icon: require('../../../assets/Images/behance.png'), borderColor: '#0057FF' },
  { label: 'Enter Dribble username', icon: require('../../../assets/Images/dribble.png'), borderColor: '#EA4C89' },
  { label: 'Enter Figma Community username', icon: require('../../../assets/Images/figma.png'), borderColor: '#A259FF' },
  { label: 'Enter Github Username', icon: require('../../../assets/Images/github.png'), borderColor: '#000000' },
  { label: 'Enter Medium Username', icon: require('../../../assets/Images/medium.png'), borderColor: '#000000' },
  { label: 'Enter YouTube Channel name', icon: require('../../../assets/Images/youtube.png'), borderColor: '#FF0000' },
  { label: 'Enter your website URL', icon: require('../../../assets/Images/internet.png'), borderColor: '#0057FF' },
];

const PortfolioTab = () => (
  <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
    {socialLinks.map((item, index) => (
      <View key={index} style={[styles.inputContainer, { borderColor: item.borderColor }]}>
        <View style={styles.leftSection}>
          <Image source={item.icon} style={styles.icon} resizeMode="contain" />
          <TextInput placeholder={item.label} placeholderTextColor="#888" style={styles.input} />
        </View>
        <Ionicons name="checkmark-circle" size={20} color="#6C8EF5" />
      </View>
    ))}
  </ScrollView>
);

export default PortfolioTab;
