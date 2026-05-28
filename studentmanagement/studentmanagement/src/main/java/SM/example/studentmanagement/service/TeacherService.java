package SM.example.studentmanagement.service;

import SM.example.studentmanagement.entity.Student;
import SM.example.studentmanagement.entity.Teacher;
import SM.example.studentmanagement.enums.Section;
import SM.example.studentmanagement.exceptions.NotFoundException;
import SM.example.studentmanagement.repository.StudentRepository;
import SM.example.studentmanagement.repository.TeacherRepository;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TeacherService {

    private final TeacherRepository teacherRepository;
    private final StudentRepository studentRepository;
    public TeacherService(TeacherRepository teacherRepository,StudentRepository studentRepository){
        this.teacherRepository=teacherRepository;
        this.studentRepository=studentRepository;
    }


    public Teacher findByEmployeeId(String employeeId) {
        return teacherRepository.findByEmployeeId(employeeId)
                .orElseThrow(()-> new NotFoundException("Teacher not found with Employee ID: " + employeeId));
    }

    public List<Student> findByDepartmentAndSection(String employeeId,Section section) {
        Optional<Teacher> teacher = teacherRepository.findByEmployeeId(employeeId);
        return studentRepository.findByDepartmentAndSection(teacher.orElseThrow().getDepartment(),section);
    }

    public Student updateStudentByMentor(String mentorEmployeeId, String studentRegisterNumber, Student studentUpdatedData) {
        Student student = studentRepository.findByRegisterNumber(studentRegisterNumber)
                .orElseThrow(() -> new NotFoundException("Student not found"));
        if (!student.getMentor().getEmployeeId().equals(mentorEmployeeId)) {
            throw new AccessDeniedException("You are not the assigned mentor for this student.");
        }
        student.setName(studentUpdatedData.getName());
        student.setMobileNumber(studentUpdatedData.getMobileNumber());
        student.setAddress(studentUpdatedData.getAddress());
        student.setFatherMobileNumber(studentUpdatedData.getFatherMobileNumber());
        student.setFatherName(studentUpdatedData.getFatherName());
        student.setPerformance(studentUpdatedData.getPerformance());
        student.setDateOfBirth(studentUpdatedData.getDateOfBirth());
        student.setEmail(studentUpdatedData.getEmail());
        student.setMobileNumber(studentUpdatedData.getMobileNumber());
        return studentRepository.save(student);
    }

}
