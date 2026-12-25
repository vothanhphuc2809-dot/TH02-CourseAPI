
import React, {
  useState,
  useEffect,
  useCallback
} from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  StatusBar,
  TouchableOpacity
} from 'react-native';

import CourseCard from './components/CourseCard';
import SearchBar from './components/SearchBar';
import Loading from './components/Loading';
import ErrorMessage from './components/ErrorMessage';

import { fetchCourses } from './api/coursesApi';

export default function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [keyword, setKeyword] = useState('');

  // Tải danh sách khóa học từ API
  const loadCourses = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const data = await fetchCourses();
      setCourses(data);
    } catch (err) {
      console.log('API Error:', err);

      setError(
        'Không thể kết nối máy chủ. Vui lòng kiểm tra Internet và thử lại!'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Gọi API khi mở ứng dụng
  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  // Tìm kiếm khóa học
  const filteredCourses = courses.filter(item => {
    const search = keyword.trim().toLowerCase();

    return (
      item.title?.toLowerCase().includes(search) ||
      item.body?.toLowerCase().includes(search)
    );
  });

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#5B43C6"
        barStyle="light-content"
      />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          🎓 COURSE API
        </Text>

        <Text style={styles.subtitle}>
          Ứng dụng danh sách khóa học
        </Text>
      </View>

      {/* SEARCH */}
      <SearchBar
        keyword={keyword}
        onChange={setKeyword}
      />

      {/* LOADING */}
      {loading && <Loading />}

      {/* ERROR */}
      {!loading && error !== '' && (
        <ErrorMessage
          message={error}
          onRetry={loadCourses}
        />
      )}

      {/* SUCCESS */}
      {!loading && error === '' && (
        <>
          <View style={styles.success}>
            <Text style={styles.successText}>
              ✓ Tải dữ liệu thành công
            </Text>

            <Text style={styles.count}>
              {filteredCourses.length} kết quả
            </Text>
          </View>

          {/* COURSE LIST */}
          <FlatList
            style={styles.list}
            data={filteredCourses}
            keyExtractor={(item, index) =>
              item.id?.toString() || index.toString()
            }
            renderItem={({ item }) => (
              <CourseCard course={item} />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={
              <Text style={styles.empty}>
                Không tìm thấy khóa học!
              </Text>
            }
            onRefresh={loadCourses}
            refreshing={loading}
          />

          {/* REFRESH BUTTON */}
          <TouchableOpacity
            style={styles.refresh}
            onPress={loadCourses}
            activeOpacity={0.8}
          >
            <Text style={styles.refreshText}>
              ↻ Làm mới dữ liệu
            </Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

// STYLESHEET
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F3FF'
  },

  header: {
    backgroundColor: '#5B43C6',
    paddingTop: 45,
    paddingBottom: 25,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25
  },

  headerTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center'
  },

  subtitle: {
    fontSize: 14,
    color: '#E5DFFF',
    textAlign: 'center',
    marginTop: 8
  },

  success: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 15,
    marginBottom: 10,
    padding: 12,
    backgroundColor: '#E5F8EC',
    borderRadius: 10
  },

  successText: {
    color: '#168044',
    fontWeight: 'bold',
    fontSize: 13
  },

  count: {
    color: '#5B43C6',
    fontWeight: 'bold',
    fontSize: 13
  },

  list: {
    flex: 1
  },

  listContent: {
    paddingHorizontal: 15,
    paddingBottom: 15
  },

  empty: {
    textAlign: 'center',
    color: '#888888',
    fontSize: 15,
    marginTop: 40
  },

  refresh: {
    backgroundColor: '#5B43C6',
    padding: 15,
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 15,
    borderRadius: 12,
    alignItems: 'center'
  },

  refreshText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold'
  }
});
