import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface UserProfile {
  age: string;
  weight: string;
  height: string;
  healthConditions: string[];
  dietaryPreferences: {
    noAddedSugar: boolean;
    lowSodium: boolean;
    lowFat: boolean;
    highProtein: boolean;
    organic: boolean;
  };
  allergies: string;
}

const HEALTH_CONDITIONS = [
  'Diabetes',
  'Hypertension',
  'Heart Disease',
  'High Cholesterol',
  'Obesity',
  'None'
];

export default function ProfileScreen() {
  const [profile, setProfile] = useState<UserProfile>({
    age: '',
    weight: '',
    height: '',
    healthConditions: [],
    dietaryPreferences: {
      noAddedSugar: false,
      lowSodium: false,
      lowFat: false,
      highProtein: false,
      organic: false,
    },
    allergies: '',
  });

  const [saved, setSaved] = useState(false);

  // Load profile on mount
  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const savedProfile = await AsyncStorage.getItem('userProfile');
      if (savedProfile) {
        setProfile(JSON.parse(savedProfile));
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const saveProfile = async () => {
    try {
      await AsyncStorage.setItem('userProfile', JSON.stringify(profile));
      setSaved(true);
      Alert.alert('Success', 'Profile saved!');
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      console.error('Error saving profile:', error);
      Alert.alert('Error', 'Failed to save profile');
    }
  };

  const toggleHealthCondition = (condition: string) => {
    setProfile(prev => {
      const conditions = prev.healthConditions.includes(condition)
        ? prev.healthConditions.filter(c => c !== condition)
        : [...prev.healthConditions, condition];
      return { ...prev, healthConditions: conditions };
    });
  };

  const toggleDietaryPreference = (key: keyof UserProfile['dietaryPreferences']) => {
    setProfile(prev => ({
      ...prev,
      dietaryPreferences: {
        ...prev.dietaryPreferences,
        [key]: !prev.dietaryPreferences[key]
      }
    }));
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>👤 My Profile</Text>
      </View>

      <View style={styles.content}>
        {/* Basic Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Basic Information</Text>
          
          <Text style={styles.label}>Age</Text>
          <TextInput
            style={styles.input}
            value={profile.age}
            onChangeText={(text) => setProfile({ ...profile, age: text })}
            placeholder="Enter your age"
            keyboardType="numeric"
          />

          <Text style={styles.label}>Weight (kg)</Text>
          <TextInput
            style={styles.input}
            value={profile.weight}
            onChangeText={(text) => setProfile({ ...profile, weight: text })}
            placeholder="Enter your weight"
            keyboardType="numeric"
          />

          <Text style={styles.label}>Height (cm)</Text>
          <TextInput
            style={styles.input}
            value={profile.height}
            onChangeText={(text) => setProfile({ ...profile, height: text })}
            placeholder="Enter your height"
            keyboardType="numeric"
          />
        </View>

        {/* Health Conditions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Health Conditions</Text>
          {HEALTH_CONDITIONS.map(condition => (
            <TouchableOpacity
              key={condition}
              style={styles.checkboxRow}
              onPress={() => toggleHealthCondition(condition)}
            >
              <View style={[
                styles.checkbox,
                profile.healthConditions.includes(condition) && styles.checkboxChecked
              ]}>
                {profile.healthConditions.includes(condition) && (
                  <Text style={styles.checkmark}>✓</Text>
                )}
              </View>
              <Text style={styles.checkboxLabel}>{condition}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Dietary Preferences */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What I Value Most</Text>
          
          <View style={styles.switchRow}>
            <Text style={styles.switchLabel}>No Added Sugar</Text>
            <Switch
              value={profile.dietaryPreferences.noAddedSugar}
              onValueChange={() => toggleDietaryPreference('noAddedSugar')}
              trackColor={{ false: '#767577', true: '#4CAF50' }}
            />
          </View>

          <View style={styles.switchRow}>
            <Text style={styles.switchLabel}>Low Sodium</Text>
            <Switch
              value={profile.dietaryPreferences.lowSodium}
              onValueChange={() => toggleDietaryPreference('lowSodium')}
              trackColor={{ false: '#767577', true: '#4CAF50' }}
            />
          </View>

          <View style={styles.switchRow}>
            <Text style={styles.switchLabel}>Low Fat</Text>
            <Switch
              value={profile.dietaryPreferences.lowFat}
              onValueChange={() => toggleDietaryPreference('lowFat')}
              trackColor={{ false: '#767577', true: '#4CAF50' }}
            />
          </View>

          <View style={styles.switchRow}>
            <Text style={styles.switchLabel}>High Protein</Text>
            <Switch
              value={profile.dietaryPreferences.highProtein}
              onValueChange={() => toggleDietaryPreference('highProtein')}
              trackColor={{ false: '#767577', true: '#4CAF50' }}
            />
          </View>

          <View style={styles.switchRow}>
            <Text style={styles.switchLabel}>Prefer Organic</Text>
            <Switch
              value={profile.dietaryPreferences.organic}
              onValueChange={() => toggleDietaryPreference('organic')}
              trackColor={{ false: '#767577', true: '#4CAF50' }}
            />
          </View>
        </View>

        {/* Allergies */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Allergies & Intolerances</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={profile.allergies}
            onChangeText={(text) => setProfile({ ...profile, allergies: text })}
            placeholder="E.g., peanuts, gluten, lactose..."
            multiline
            numberOfLines={4}
          />
        </View>

        {/* Save Button */}
        <TouchableOpacity 
          style={[styles.saveButton, saved && styles.saveButtonSuccess]}
          onPress={saveProfile}
        >
          <Text style={styles.saveButtonText}>
            {saved ? '✓ Saved!' : 'Save Profile'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4CAF50',
    padding: 20,
    paddingTop: 60,
    alignItems: 'center',
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  content: {
    padding: 20,
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 5,
    marginTop: 10,
    color: '#555',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 4,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  checkmark: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    fontSize: 16,
    color: '#333',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  switchLabel: {
    fontSize: 16,
    color: '#333',
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  saveButtonSuccess: {
    backgroundColor: '#2196F3',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
