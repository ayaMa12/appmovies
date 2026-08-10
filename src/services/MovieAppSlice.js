import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// 1. أضفنا export وجعلنا المعامل الأول عبارة عن Object تفكيك
export const fetchDataMovieCard = createAsyncThunk(
  "Movie/fetchDataMovieCard",
  async ({ type, genreId, API_KEY }, thunkAPI) => {
    try {
      let url = `https://api.themoviedb.org/3/movie/${type}?api_key=${API_KEY}`;

      if (genreId) {
        url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${genreId}`;
      }

      const response = await axios.get(url);
      // في axios نقوم بإرجاع response.data.results مباشرة

      return response.data.results;
    } catch (error) {
      // التعامل مع أخطاء axios بشكل صحيح
      return thunkAPI.rejectWithValue(
        error.response?.data?.status_message || "Failed to fetch movies",
      );
    }
  },
);
export const fetchDataMovieCardgenre = createAsyncThunk(
  "Movie/fetchDataMovieCardgenre",
  async ({ API_KEY }, thunkAPI) => {
    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}`,
      );

      return response.data.genres;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.status_message || "Failed to fetch genre",
      );
    }
  },
);
export const fetchSearchBar = createAsyncThunk(
  "Movie/fetchSearchBar",
  async ({ query, signal, API_KEY }, thunkAPI) => {
    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`,
        { signal },
      );
      return response.data.results;
    } catch (error) {
      // 💡 التعديل هنا: إذا تم إلغاء الطلب بسبب الكتابة السريعة، لا تفعل شيء وتجاهل الخطأ
      if (axios.isCancel(error)) {
        return [];
      }

      return thunkAPI.rejectWithValue(
        error.response?.data?.status_message || "Failed to fetch SearchBar",
      );
    }
  },
);
export const fetchFavorites = createAsyncThunk(
  "Movie/fetchFavorites",
  async ({ API_KEY }, thunkAPI) => {
    try {
      const id = JSON.parse(localStorage.getItem("favorites")) || [];
      const movies = await Promise.all(
        //  بتمرر العنصر للدالة map
        // parameter والدالة تستقبله في
        //axios ثم تستخدمه داخل
        //وبعدين تروح في الرابط    async (id)القيم اللي بلف عليها هنا بتتجط هنا id.map
        //بتقول استني علي النتيجة لحد ما الوعود تنتهي هظهرهم مع بعض    await
        //  Promise يرجع axios.get()
        //    Response.  يرجع  await axios.get()
        //  API البيانات الفعلية القادمة من الـ  response.data
        id.map(async (id) => {
          const response = await axios.get(
            `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`,
          );
          return response.data;
        }),
      );
      return movies;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);
// MovieDetails
export const fetchMovieDetails = createAsyncThunk(
  "Movie/fetchMovieDetails",
  async ({ id, API_KEY }, thunkAPI) => {
    try {
      const [movieRes, creditsRes, trailerRes] = await Promise.all([
        axios.get(
          `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`,
        ),
        axios.get(
          `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}`,
        ),
        axios.get(
          `https://api.themoviedb.org/3/movie/${id}/videos?api_key=${API_KEY}`,
        ),
      ]);
      console.log("trailerRes", trailerRes.data.results);
console.log("movieRes",movieRes.data);
console.log("creditsRes",creditsRes.data.cast);

      const trailer = trailerRes.data.results.find(
        (video) => video.type === "Trailer" && video.site === "YouTube",
      );

      return {
        movie: movieRes.data,
        cast: creditsRes.data.cast,
        trailer,
      };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);
export const MovieAppSlice = createSlice({
  name: "MovieCard",
  initialState: {
    data: [],
    typeMoviegenre: [],
    dataSearchBar: [],
    FavoritesMovie: [],
    loading: false,
    error: null,
    movieDetails: null,
    cast: [],
    trailer: null,
  },
  reducers: {
    clearSearch(state) {
      state.dataSearchBar = [];
    },
    filterFavoriat(state, action) {
      // action.payload ===id
      state.FavoritesMovie = state.FavoritesMovie.filter(
        (movie) => movie.id !== action.payload,
      );
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDataMovieCard.pending, (state) => {
        state.loading = true;
        state.error = null;
        console.log("pending");
      })
      .addCase(fetchDataMovieCard.fulfilled, (state, action) => {
        state.loading = false;
        // 3. استبدال البيانات بدلاً من عمل push لمصفوفة كاملة
        state.data = action.payload;
        console.log("fulfilled");
      })
      .addCase(fetchDataMovieCard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        console.log("rejected");
      })
      //   ======================================================
      .addCase(fetchDataMovieCardgenre.pending, (state) => {
        state.loading = false;
        console.log("pending");
      })
      .addCase(fetchDataMovieCardgenre.fulfilled, (state, action) => {
        state.loading = false;
        // 3. استبدال البيانات بدلاً من عمل push لمصفوفة كاملة
        state.typeMoviegenre = action.payload;
        console.log("fulfilled");
      })
      .addCase(fetchDataMovieCardgenre.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        console.log("rejected");
      })
      //   ===========================================================
      .addCase(fetchSearchBar.pending, (state) => {
        state.loading = true;
        state.error = null;
        console.log("pending");
      })
      .addCase(fetchSearchBar.fulfilled, (state, action) => {
        state.loading = false;
        // 3. استبدال البيانات بدلاً من عمل push لمصفوفة كاملة
        state.dataSearchBar = action.payload;
        console.log("fulfilled");
      })
      .addCase(fetchSearchBar.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        console.log("rejected");
      })
      .addCase(fetchFavorites.pending, (state) => {
        state.loading = true;
        state.error = null;
        console.log("pending");
      })
      .addCase(fetchFavorites.fulfilled, (state, action) => {
        state.loading = false;
        // 3. استبدال البيانات بدلاً من عمل push لمصفوفة كاملة
        state.FavoritesMovie = action.payload;
        console.log("fulfilled");
      })
      .addCase(fetchFavorites.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        console.log("rejected");
      })
      // ==========================================================
      .addCase(fetchMovieDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
        console.log("pending");
      })
      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.loading = false;

        state.movieDetails = action.payload.movie;
        state.cast = action.payload.cast;
        state.trailer = action.payload.trailer;
      })
      .addCase(fetchMovieDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        console.log("rejected");
      });
  },
});
export const { clearSearch, filterFavoriat } = MovieAppSlice.actions;
export default MovieAppSlice.reducer;
