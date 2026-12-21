import React from 'react';
import { Linking, ScrollView, StyleSheet, Text } from 'react-native';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { colors } from '../theme/colors';

const SKILLS = ['React Native', 'React', 'TypeScript', 'JavaScript', 'HTML & CSS'];

export function ProfileScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.name}>Abhay</Text>
      <Text style={styles.role}>React Native & Frontend Developer</Text>
      <Card title="Skills">
        {SKILLS.map(skill => (
          <Text key={skill} style={styles.skill}>• {skill}</Text>
        ))}
      </Card>
      {/* Replace with your GitHub profile URL */}
      <Button title="View my GitHub" onPress={() => Linking.openURL('https://github.com')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 16, backgroundColor: colors.background, flexGrow: 1 },
  name: { fontSize: 32, fontWeight: '800', color: colors.text },
  role: { fontSize: 16, color: colors.muted },
  skill: { fontSize: 16, color: colors.text },
});
