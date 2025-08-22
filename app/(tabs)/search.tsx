import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchMovies } from "@/services/api";
import { updateSearchCount } from "@/services/appwrite";
import { useFetch } from "@/services/useFetch";
import { useCallback, useEffect, useState } from "react";
import { Image, Text, View, ActivityIndicator, FlatList } from "react-native";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const fetchMoviesCallback = useCallback(
    () => fetchMovies({ query: searchQuery }),
    [searchQuery]
  );

  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
    refetch: loadMovies,
    reset,
  } = useFetch(fetchMoviesCallback, false);

  // Debouncing search term
  useEffect(() => {
    const timeoutId = setTimeout(async () => {
      if (searchQuery.trim()) {
        await loadMovies();
        // if (movies?.length! > 0 && movies?.[0])
        //   await updateSearchCount(searchQuery, movies[0]);
      } else {
        reset();
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, loadMovies, reset, movies]);

  useEffect(() => {
    if (movies?.length! > 0 && movies?.[0]) {
      updateSearchCount(searchQuery, movies[0]);
    }
  }, [searchQuery, movies]);

  return (
    <View className="flex-1 bg-primary">
      <Image
        source={images.bg}
        className="absolute w-full z-0"
        resizeMode="cover"
      />

      <FlatList
        data={movies}
        renderItem={({ item }) => <MovieCard {...item} />}
        keyExtractor={(item) => item.id.toString()}
        className="px-5"
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: "center",
          gap: 16,
          marginVertical: 16,
        }}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListHeaderComponent={
          <>
            <View className="w-full flex-row justify-center mt-20 items-center">
              <Image source={icons.logo} className="w-12 h-10" />
            </View>
            <View className="my-5">
              <SearchBar
                value={searchQuery}
                onChangeText={(text: string) => setSearchQuery(text)}
                placeholder="Search through 300+ movies online"
              />
            </View>

            {moviesLoading && (
              <ActivityIndicator
                size="large"
                color="#0000ff"
                className="my-3"
              />
            )}

            {moviesError && (
              <Text className="text-red-500 px-5 my-3">
                Error: {moviesError.message}
              </Text>
            )}

            {!moviesLoading &&
              !moviesError &&
              searchQuery.trim() &&
              movies?.length > 0 && (
                <Text className="font-bold text-xl text-white">
                  Search results for
                  <Text className="text-accent"> {searchQuery}</Text>
                </Text>
              )}
          </>
        }
        ListEmptyComponent={
          !moviesLoading && !moviesError ? (
            <View className="mt-10 px-5">
              <Text className="text-center text-gray-500">
                {searchQuery.trim()
                  ? "No movies found"
                  : "Start typing to search for movies"}
              </Text>
            </View>
          ) : null
        }
        // scrollEnabled={false}
      />
    </View>
  );
};

{
  /* <ScrollView
  className="flex-1 px-5"
  showsVerticalScrollIndicator={false}
  contentContainerStyle={{ paddingBottom: 10, minHeight: "100%" }}
>
  <Image source={icons.logo} className="mx-auto mt-20 mb-5 w-12 h-10" />

  <View className="flex-1 mt-5">
    <SearchBar placeholder="Search through 300+ movies online" />

    <>
      <Text className="font-bold text-lg text-white mt-5 mb-3">
        Search results for
      </Text>
    </>
  </View>
</ScrollView> */
}
export default Search;
