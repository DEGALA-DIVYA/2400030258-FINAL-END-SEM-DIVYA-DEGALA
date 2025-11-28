import { useState, useMemo } from 'react'
import './App.css'

// Sample student data
const generateStudents = () => {
  const students = [];
  const names = ['Alex', 'Emma', 'John', 'Sarah', 'Michael', 'Lisa', 'David', 'Emily', 'James', 'Olivia'];
  for (let i = 1; i <= 50; i++) {
    students.push({
      id: i,
      name: `${names[Math.floor(Math.random() * names.length)]} ${['Smith', 'Johnson', 'Brown', 'Davis', 'Wilson'][Math.floor(Math.random() * 5)]}`,
      email: `student${i}@example.com`,
      grade: Math.floor(Math.random() * 100) + 1,
      major: ['Computer Science', 'Mathematics', 'Physics', 'Chemistry', 'Biology'][Math.floor(Math.random() * 5)]
    });
  }
  return students;
};

function StudentRecords({ user, onLogout }) {
  const [students] = useState(generateStudents());
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('id');
  const [sortOrder, setSortOrder] = useState('asc');
  const [filterMajor, setFilterMajor] = useState('All');
  const [selectedStudents, setSelectedStudents] = useState([]);
  const studentsPerPage = 10;

  // Get unique majors for filter
  const majors = ['All', ...new Set(students.map(s => s.major))];

  // Filter, search, and sort students
  const filteredAndSortedStudents = useMemo(() => {
    let filtered = students;

    // Filter by major
    if (filterMajor !== 'All') {
      filtered = filtered.filter(s => s.major === filterMajor);
    }

    // Search
    if (searchTerm) {
      filtered = filtered.filter(s => 
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.major.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort
    filtered.sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];
      
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [students, searchTerm, sortBy, sortOrder, filterMajor]);

  // Calculate pagination
  const indexOfLastStudent = currentPage * studentsPerPage;
  const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;
  const currentStudents = filteredAndSortedStudents.slice(indexOfFirstStudent, indexOfLastStudent);
  const totalPages = Math.ceil(filteredAndSortedStudents.length / studentsPerPage);

  // Handle page navigation
  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  // Handle sorting
  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
    setCurrentPage(1);
  };

  // Handle student selection
  const toggleStudentSelection = (studentId) => {
    setSelectedStudents(prev => 
      prev.includes(studentId) 
        ? prev.filter(id => id !== studentId)
        : [...prev, studentId]
    );
  };

  const selectAllOnPage = () => {
    const allSelected = currentStudents.every(s => selectedStudents.includes(s.id));
    if (allSelected) {
      setSelectedStudents(prev => prev.filter(id => !currentStudents.find(s => s.id === id)));
    } else {
      setSelectedStudents(prev => [...new Set([...prev, ...currentStudents.map(s => s.id)])]);
    }
  };

  // Reset to page 1 when filters change
  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleFilterChange = (value) => {
    setFilterMajor(value);
    setCurrentPage(1);
  };

  return (
    <div className="app">
      <div className="header-bar">
        <h1>Student Records</h1>
        <div className="user-info">
          <span className="welcome-text">Welcome, {user.name}!</span>
          <button onClick={onLogout} className="logout-button">
            Logout
          </button>
        </div>
      </div>
      
      <div className="controls">
        <div className="search-box">
          <input 
            type="text"
            placeholder="🔍 Search by name, email, or major..."
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-sort">
          <div className="filter-group">
            <label>Filter by Major:</label>
            <select 
              value={filterMajor} 
              onChange={(e) => handleFilterChange(e.target.value)}
              className="filter-select"
            >
              {majors.map(major => (
                <option key={major} value={major}>{major}</option>
              ))}
            </select>
          </div>
          
          <div className="stats">
            <span className="total-count">
              Showing {currentStudents.length} of {filteredAndSortedStudents.length} students
            </span>
            {selectedStudents.length > 0 && (
              <span className="selected-count">
                {selectedStudents.length} selected
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="student-list">
        <table>
          <thead>
            <tr>
              <th>
                <input 
                  type="checkbox"
                  onChange={selectAllOnPage}
                  checked={currentStudents.length > 0 && currentStudents.every(s => selectedStudents.includes(s.id))}
                />
              </th>
              <th onClick={() => handleSort('id')} className="sortable">
                ID {sortBy === 'id' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th onClick={() => handleSort('name')} className="sortable">
                Name {sortBy === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th onClick={() => handleSort('email')} className="sortable">
                Email {sortBy === 'email' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th onClick={() => handleSort('grade')} className="sortable">
                Grade {sortBy === 'grade' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th onClick={() => handleSort('major')} className="sortable">
                Major {sortBy === 'major' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
            </tr>
          </thead>
          <tbody>
            {currentStudents.length > 0 ? (
              currentStudents.map(student => (
                <tr 
                  key={student.id}
                  className={selectedStudents.includes(student.id) ? 'selected' : ''}
                >
                  <td>
                    <input 
                      type="checkbox"
                      checked={selectedStudents.includes(student.id)}
                      onChange={() => toggleStudentSelection(student.id)}
                    />
                  </td>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>
                    <span className={`grade-badge ${student.grade >= 70 ? 'pass' : 'fail'}`}>
                      {student.grade}
                    </span>
                  </td>
                  <td>{student.major}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="no-results">
                  No students found matching your criteria
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <button 
          onClick={handlePrevious} 
          disabled={currentPage === 1}
          className="btn-previous"
        >
          ← Previous
        </button>
        <span className="page-indicator">
          Page {currentPage} of {totalPages || 1}
        </span>
        <button 
          onClick={handleNext} 
          disabled={currentPage === totalPages || totalPages === 0}
          className="btn-next"
        >
          Next →
        </button>
      </div>
    </div>
  )
}

export default StudentRecords;
