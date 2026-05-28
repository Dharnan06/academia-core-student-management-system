package SM.example.studentmanagement.repository;

import SM.example.studentmanagement.entity.Student;
import SM.example.studentmanagement.enums.Department;
import SM.example.studentmanagement.enums.Section;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {

    Optional<Student> findByRegisterNumber(String registerNumber);

    boolean existsByRegisterNumber(String registerNumber);

    List<Student> findByDepartmentAndSection(Department department, Section section);

    Optional<Student> findByEmail(String email);

    List<Student> findByMentorId(Long teacherId);
}
