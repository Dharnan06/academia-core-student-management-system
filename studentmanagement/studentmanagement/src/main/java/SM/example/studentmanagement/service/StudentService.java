package SM.example.studentmanagement.service;

import SM.example.studentmanagement.entity.Student;
import SM.example.studentmanagement.exceptions.NotFoundException;
import SM.example.studentmanagement.repository.StudentRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    private StudentRepository studentRepository;
    public StudentService(StudentRepository studentRepository){
        this.studentRepository=studentRepository;
    }

    public Student getByRegisterNumber(String registerNumber) {
        return studentRepository.findByRegisterNumber(registerNumber)
                .orElseThrow(()-> new NotFoundException("Student not found with Register Number: " + registerNumber));
    }

    public Student findByEmail(String email) {
        return studentRepository.findByEmail(email)
                .orElseThrow(()-> new NotFoundException("Student not found with This Email Id: " + email));
    }

    public List<Student> findByMentorId(Long teacherId) {
        return studentRepository.findByMentorId(teacherId);
    }
}
