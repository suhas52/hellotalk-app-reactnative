import { useQuery } from "@tanstack/react-query";
import { View } from "react-native-reanimated/lib/typescript/Animated";
import { SafeAreaView } from "react-native-safe-area-context";

const params = new URLSearchParams({
  category_v3_id: "0",
  lang_ids: "5001",
  offset: "0",
  limit: "100",
  refresh: "true",
  topic_id_v2: "0",
  mark: "false",
});

export default function HomeScreen() {
  const getChannels = async () => {
    const response = await fetch(
      `https://api-middleeast.hellotalk8.com/livehub/channel_list/voice?${params.toString()}`,
      {
        method: "GET",
        headers: {
          "User-Agent": "android;6.1.70;One;11;130230283",
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3NzI1MzEzOTQsInNyYyI6MiwidWlkIjoxMzA3MDAzNTl9.N0thJ2_lB_Z0m4mVAou5feLEEOZqRNom6xM1SJZ2zSI",
        },
      },
    );
    return await response.json();
  };
  const { data } = useQuery({
    queryKey: ["channels"],
    queryFn: getChannels,
  });
  return (
    <SafeAreaView>
      <View></View>
    </SafeAreaView>
  );
}
