import { DATABASE_ID, databases, HABITS_COLLECTION_ID } from "@/lib/appwrite";
import { useAuth } from "@/lib/auth-context";
import { router } from "expo-router";
import { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { ID } from "react-native-appwrite";
import { Button, SegmentedButtons, TextInput } from "react-native-paper";

const FREQUENCIES = [
  { label: "Daily", value: "daily" },
  { label: "Weekly", value: "weekly" },
  { label: "Monthly", value: "monthly" },
];

export default function ADDHabitScreen() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [frequency, setFrequency] = useState("daily");
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  const handleSubmit = async () => {
    if (!user) {
      return;
    }
    try {
      await databases.createDocument(
        DATABASE_ID,
        HABITS_COLLECTION_ID,
        ID.unique(),
        {
          user_id: user.$id,
          title,
          description,
          frequency,
          streak_count: 0,
          created_at: new Date().toISOString(),
          last_completed: new Date().toISOString(),
        }
      );

      // Reset form
      setTitle("");
      setDescription("");
      setFrequency("daily");
      setError(null);
      router.back();
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
        return;
      } else {
        setError("An unknown error occurred.");
      }
    }finally {
      // Any cleanup actions can be performed here
      setError(null);
    }
  };

  return (
    <View style={style.contenier}>
      <TextInput
        label={"Title"}
        mode="outlined"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={style.input}
        label={"Description"}
        mode="outlined"
        multiline
        value={description}
        onChangeText={setDescription}
        numberOfLines={4}
      />
      <SegmentedButtons
        style={style.freq}
        value={frequency}
        onValueChange={setFrequency}
        buttons={FREQUENCIES}
      />
      <Button
        mode="contained"
        disabled={!title || !description || !frequency}
        onPress={() => handleSubmit()}
      >
        Add Habit
      </Button>
      {error && <Text style={{ color: "red", marginTop: 8 }}>{error}</Text>}
    </View>
  );
}

const style = StyleSheet.create({
  contenier: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  input: {
    marginBottom: 8,
  },
  freq: {
    marginBottom: 24,
  },
});
