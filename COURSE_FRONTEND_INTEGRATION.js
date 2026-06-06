/**
 * Frontend Integration Guide - Course Management
 * 
 * How to integrate the SmartEdu Course Management System
 * with your React frontend application
 */

// ============================================
// 1. COURSE SERVICE
// ============================================

// File: src/services/courseService.js

import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const courseService = {
  
  // Get all courses with filters
  getAllCourses: async (params = {}) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/courses`, { params });
      return response.data;
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to fetch courses'
      };
    }
  },

  // Get single course
  getCourseById: async (courseId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/courses/${courseId}`);
      return response.data;
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to fetch course'
      };
    }
  },

  // Create course (Instructor/Admin)
  createCourse: async (courseData) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(`${API_BASE_URL}/courses`, courseData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      return response.data;
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to create course'
      };
    }
  },

  // Update course
  updateCourse: async (courseId, courseData) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(
        `${API_BASE_URL}/courses/${courseId}`,
        courseData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      return response.data;
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to update course'
      };
    }
  },

  // Delete course
  deleteCourse: async (courseId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.delete(`${API_BASE_URL}/courses/${courseId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      return response.data;
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to delete course'
      };
    }
  },

  // Search courses
  searchCourses: async (searchParams) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/courses/search`, {
        params: searchParams
      });
      return response.data;
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Search failed'
      };
    }
  },

  // Get all categories
  getAllCategories: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/courses/categories/list`);
      return response.data;
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to fetch categories'
      };
    }
  },

  // Get courses by category
  getCoursesByCategory: async (category, params = {}) => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/courses/category/${category}`,
        { params }
      );
      return response.data;
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to fetch courses'
      };
    }
  },

  // Get instructor courses
  getInstructorCourses: async (instructorId, params = {}) => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/courses/instructor/${instructorId}`,
        { params }
      );
      return response.data;
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to fetch courses'
      };
    }
  },

  // Enroll in course
  enrollCourse: async (courseId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        `${API_BASE_URL}/courses/${courseId}/enroll`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      return response.data;
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Enrollment failed'
      };
    }
  },

  // Unenroll from course
  unenrollCourse: async (courseId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        `${API_BASE_URL}/courses/${courseId}/unenroll`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      return response.data;
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Unenrollment failed'
      };
    }
  }
};

export default courseService;

// ============================================
// 2. COURSE CONTEXT
// ============================================

// File: src/context/CourseContext.jsx

import React, { createContext, useState, useCallback } from 'react';
import courseService from '../services/courseService';

export const CourseContext = createContext();

export const CourseProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all courses
  const fetchCourses = useCallback(async (filters = {}) => {
    setLoading(true);
    setError(null);
    const result = await courseService.getAllCourses(filters);
    if (result.success) {
      setCourses(result.data.courses);
    } else {
      setError(result.message);
    }
    setLoading(false);
    return result;
  }, []);

  // Fetch single course
  const fetchCourseById = useCallback(async (courseId) => {
    setLoading(true);
    setError(null);
    const result = await courseService.getCourseById(courseId);
    if (result.success) {
      setSelectedCourse(result.data);
    } else {
      setError(result.message);
    }
    setLoading(false);
    return result;
  }, []);

  // Create course
  const createCourse = useCallback(async (courseData) => {
    setLoading(true);
    setError(null);
    const result = await courseService.createCourse(courseData);
    if (result.success) {
      setCourses([...courses, result.data]);
    } else {
      setError(result.message);
    }
    setLoading(false);
    return result;
  }, [courses]);

  // Update course
  const updateCourse = useCallback(async (courseId, courseData) => {
    setLoading(true);
    setError(null);
    const result = await courseService.updateCourse(courseId, courseData);
    if (result.success) {
      setCourses(courses.map(c => c._id === courseId ? result.data : c));
      if (selectedCourse?._id === courseId) {
        setSelectedCourse(result.data);
      }
    } else {
      setError(result.message);
    }
    setLoading(false);
    return result;
  }, [courses, selectedCourse]);

  // Delete course
  const deleteCourse = useCallback(async (courseId) => {
    setLoading(true);
    setError(null);
    const result = await courseService.deleteCourse(courseId);
    if (result.success) {
      setCourses(courses.filter(c => c._id !== courseId));
    } else {
      setError(result.message);
    }
    setLoading(false);
    return result;
  }, [courses]);

  // Search courses
  const searchCourses = useCallback(async (searchParams) => {
    setLoading(true);
    setError(null);
    const result = await courseService.searchCourses(searchParams);
    if (result.success) {
      setCourses(result.data.courses);
    } else {
      setError(result.message);
    }
    setLoading(false);
    return result;
  }, []);

  // Fetch categories
  const fetchCategories = useCallback(async () => {
    const result = await courseService.getAllCategories();
    if (result.success) {
      setCategories(result.data.categories);
    }
    return result;
  }, []);

  // Enroll in course
  const enrollCourse = useCallback(async (courseId) => {
    const result = await courseService.enrollCourse(courseId);
    return result;
  }, []);

  // Unenroll from course
  const unenrollCourse = useCallback(async (courseId) => {
    const result = await courseService.unenrollCourse(courseId);
    return result;
  }, []);

  return (
    <CourseContext.Provider value={{
      courses,
      selectedCourse,
      categories,
      loading,
      error,
      fetchCourses,
      fetchCourseById,
      createCourse,
      updateCourse,
      deleteCourse,
      searchCourses,
      fetchCategories,
      enrollCourse,
      unenrollCourse,
      setError
    }}>
      {children}
    </CourseContext.Provider>
  );
};

// ============================================
// 3. USAGE - COURSE LIST COMPONENT
// ============================================

// File: src/pages/CourseList.jsx

import React, { useContext, useEffect, useState } from 'react';
import { CourseContext } from '../context/CourseContext';
import './CourseList.css';

const CourseList = () => {
  const { courses, loading, error, fetchCourses, categories, fetchCategories } = useContext(CourseContext);
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10
  });

  useEffect(() => {
    fetchCategories();
    fetchCourses(filters);
  }, []);

  const handleFilterChange = (newFilters) => {
    setFilters({ ...filters, ...newFilters });
    fetchCourses({ ...filters, ...newFilters });
  };

  if (loading) return <div className="loading">Loading courses...</div>;

  return (
    <div className="course-list-container">
      <h1>All Courses</h1>
      
      {error && <div className="error-message">{error}</div>}

      <div className="filters">
        <select onChange={(e) => handleFilterChange({ category: e.target.value })}>
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select onChange={(e) => handleFilterChange({ level: e.target.value })}>
          <option value="">All Levels</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
      </div>

      <div className="courses-grid">
        {courses.map(course => (
          <CourseCard key={course._id} course={course} />
        ))}
      </div>
    </div>
  );
};

export default CourseList;

// ============================================
// 4. USAGE - COURSE DETAIL COMPONENT
// ============================================

// File: src/pages/CourseDetail.jsx

import React, { useContext, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CourseContext } from '../context/CourseContext';
import { AuthContext } from '../auth/AuthContext';
import './CourseDetail.css';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectedCourse, loading, fetchCourseById, enrollCourse } = useContext(CourseContext);
  const { user, isAuthenticated } = useContext(AuthContext);
  const [enrolled, setEnrolled] = React.useState(false);

  useEffect(() => {
    fetchCourseById(id);
  }, [id]);

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const result = await enrollCourse(id);
    if (result.success) {
      setEnrolled(true);
      alert('Enrolled successfully!');
    } else {
      alert(result.message);
    }
  };

  if (loading) return <div className="loading">Loading course...</div>;
  if (!selectedCourse) return <div className="error">Course not found</div>;

  return (
    <div className="course-detail-container">
      <div className="course-header">
        <img src={selectedCourse.thumbnail} alt={selectedCourse.title} />
      </div>

      <div className="course-info">
        <h1>{selectedCourse.title}</h1>
        <p className="category">{selectedCourse.category}</p>
        <p className="level">Level: {selectedCourse.level}</p>
        <p className="description">{selectedCourse.description}</p>

        <div className="instructor-info">
          <h3>Instructor</h3>
          <p>{selectedCourse.instructor.name}</p>
          <p>{selectedCourse.instructor.email}</p>
        </div>

        <div className="course-stats">
          <p>Price: ${selectedCourse.price}</p>
          <p>Duration: {selectedCourse.duration} minutes</p>
          <p>Students: {selectedCourse.enrolledStudents.length}</p>
          <p>Rating: {selectedCourse.rating}/5</p>
        </div>

        {!enrolled && (
          <button onClick={handleEnroll} className="enroll-btn">
            Enroll Now
          </button>
        )}

        {enrolled && (
          <div className="enrolled-message">
            ✓ You are enrolled in this course
          </div>
        )}
      </div>

      {selectedCourse.modules.length > 0 && (
        <div className="modules-section">
          <h2>Course Modules</h2>
          {selectedCourse.modules.map((module, idx) => (
            <div key={idx} className="module">
              <h3>{module.title}</h3>
              <p>{module.description}</p>
              <ul>
                {module.lessons.map((lesson, lidx) => (
                  <li key={lidx}>{lesson.title}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseDetail;

// ============================================
// 5. USAGE - CREATE COURSE COMPONENT (Instructor)
// ============================================

// File: src/pages/CreateCourse.jsx

import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CourseContext } from '../context/CourseContext';
import './CreateCourse.css';

const CreateCourse = () => {
  const navigate = useNavigate();
  const { createCourse, categories, fetchCategories } = useContext(CourseContext);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    price: 0,
    level: 'beginner',
    duration: 0
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'price' || name === 'duration' ? Number(value) : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!formData.title || !formData.description || !formData.category) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    const result = await createCourse(formData);

    if (result.success) {
      alert('Course created successfully!');
      navigate(`/course/${result.data._id}`);
    } else {
      setError(result.message);
    }

    setLoading(false);
  };

  return (
    <div className="create-course-container">
      <h1>Create New Course</h1>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Course Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter course title"
            required
          />
        </div>

        <div className="form-group">
          <label>Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter course description"
            rows="5"
            required
          ></textarea>
        </div>

        <div className="form-group">
          <label>Category *</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select a category</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Price ($)</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="0"
              min="0"
              step="0.01"
            />
          </div>

          <div className="form-group">
            <label>Level</label>
            <select name="level" value={formData.level} onChange={handleChange}>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div className="form-group">
            <label>Duration (minutes)</label>
            <input
              type="number"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="0"
              min="0"
            />
          </div>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Course'}
        </button>
      </form>
    </div>
  );
};

export default CreateCourse;

// ============================================
// 6. USAGE - SEARCH COURSES COMPONENT
// ============================================

// File: src/pages/SearchCourses.jsx

import React, { useContext, useState } from 'react';
import { CourseContext } from '../context/CourseContext';
import './SearchCourses.css';

const SearchCourses = () => {
  const { courses, loading, searchCourses, categories, fetchCategories } = useContext(CourseContext);
  const [searchParams, setSearchParams] = useState({
    keyword: '',
    category: '',
    level: '',
    minPrice: '',
    maxPrice: '',
    sortBy: 'newest'
  });

  React.useEffect(() => {
    fetchCategories();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    
    const params = Object.keys(searchParams)
      .filter(key => searchParams[key] !== '')
      .reduce((obj, key) => {
        obj[key] = searchParams[key];
        return obj;
      }, {});

    await searchCourses(params);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSearchParams({ ...searchParams, [name]: value });
  };

  return (
    <div className="search-courses-container">
      <h1>Search Courses</h1>

      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          name="keyword"
          placeholder="Search courses..."
          value={searchParams.keyword}
          onChange={handleChange}
        />

        <select
          name="category"
          value={searchParams.category}
          onChange={handleChange}
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select
          name="level"
          value={searchParams.level}
          onChange={handleChange}
        >
          <option value="">All Levels</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>

        <input
          type="number"
          name="minPrice"
          placeholder="Min Price"
          value={searchParams.minPrice}
          onChange={handleChange}
        />

        <input
          type="number"
          name="maxPrice"
          placeholder="Max Price"
          value={searchParams.maxPrice}
          onChange={handleChange}
        />

        <select
          name="sortBy"
          value={searchParams.sortBy}
          onChange={handleChange}
        >
          <option value="newest">Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>

        <button type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      <div className="results">
        <p>{courses.length} courses found</p>
        <div className="courses-grid">
          {courses.map(course => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchCourses;

// ============================================
// 7. UPDATE APP.JSX
// ============================================

// File: src/App.jsx

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import { CourseProvider } from './context/CourseContext';
import ProtectedRoute from './auth/ProtectedRoute';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CourseList from './pages/CourseList';
import CourseDetail from './pages/CourseDetail';
import CreateCourse from './pages/CreateCourse';
import SearchCourses from './pages/SearchCourses';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CourseProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/courses" element={<CourseList />} />
            <Route path="/course/:id" element={<CourseDetail />} />
            <Route path="/search" element={<SearchCourses />} />
            
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/create-course"
              element={
                <ProtectedRoute>
                  <CreateCourse />
                </ProtectedRoute>
              }
            />
          </Routes>
        </CourseProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
